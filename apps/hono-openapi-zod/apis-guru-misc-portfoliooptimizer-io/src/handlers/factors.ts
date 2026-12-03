import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                residualizedFactorReturns: z
                  .array(z.number())
                  .meta({
                    description:
                      'residualizedFactorReturns[t] is the return of the residualized factor at the time t',
                  }),
              }),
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
    z.object({
      factors: z
        .array(
          z.object({
            factorReturns: z
              .array(z.number())
              .min(2)
              .meta({
                description:
                  'factorReturns[t] is the return of the factor at the time t; all the factorReturns arrays must have the same length',
              }),
          }),
        )
        .min(2),
      residualizedFactor: z
        .int()
        .min(1)
        .meta({ description: 'The index of the factor to residualize' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
