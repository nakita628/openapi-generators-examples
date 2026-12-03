import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const factorsHandler = new Hono().post(
  '/factors/residualization',
  describeRoute({
    description:
      'Compute the residuals of a factor against a set of factors, using a returns-based linear regression analysis.\n\nReferences\n* [Factor Research, Factor Exposure Analysis: Exploring Residualization](https://insights.factorresearch.com/research-factor-exposure-analysis-exploring-residualization/)\n* [Catalina B. Garcia, Román Salmeron, Claudia Garcia & Jose Garcia (2019): Residualization: justification, properties and application, Journal of Applied Statistics](https://doi.org/10.1080/02664763.2019.1701638)\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              Example: {
                description:
                  'Computed returns of a residualized factor, observed during 3 time periods',
                value: {
                  residualizedFactorReturns: [
                    -0.001885245901639342, 0.017622950819672134, -0.0004918032786885261,
                  ],
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  residualizedFactorReturns: Type.Array(Type.Number(), {
                    description:
                      'residualizedFactorReturns[t] is the return of the residualized factor at the time t',
                  }),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Residualization',
    tags: ['Factors'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        factors: Type.Array(
          Type.Object({
            factorReturns: Type.Array(Type.Number(), {
              minItems: 2,
              description:
                'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
            }),
          }),
          { minItems: 2 },
        ),
        residualizedFactor: Type.Integer({
          minimum: 1,
          description: 'The index of the factor to residualize',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
