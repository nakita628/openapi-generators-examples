import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InferenceCostSetResponseSchema, InferenceCostSetRangeResponseSchema } from '../components'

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

export const inferenceCostHandler = new Hono()
  .get(
    '/inferenceCost/total',
    describeRoute({
      summary: 'query for aggregated AI inference costs',
      description:
        'Returns a single aggregated InferenceCostSet covering the full requested window. Costs are broken down per model/namespace with blended and differentiated (input/output) cost-per-million-token rates under the chosen cost basis. Requires `INFERENCE_COST_ENABLED=true`.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InferenceCostSetResponseSchema)),
            },
          },
        },
        '400': { description: 'Bad request — missing or invalid parameters' },
        '501': {
          description:
            'Inference cost tracking is not enabled (`INFERENCE_COST_ENABLED` is not set to `true`)',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          window: Type.String(),
          costBasis: Type.Optional(
            Type.Union([Type.Literal('allocation'), Type.Literal('usage')], {
              default: 'allocation',
            }),
          ),
          aggregate: Type.Optional(Type.String()),
          accumulate: Type.Optional(
            Type.Union([
              Type.Literal('hour'),
              Type.Literal('day'),
              Type.Literal('week'),
              Type.Literal('month'),
            ]),
          ),
          filter: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inferenceCost/timeseries',
    describeRoute({
      summary: 'query for AI inference costs as a time series',
      description:
        'Returns one InferenceCostSet per time step within the requested window. The `accumulate` parameter is required and defines the step size. All other parameters are identical to `/inferenceCost/total`. Requires `INFERENCE_COST_ENABLED=true`.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InferenceCostSetRangeResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad request — missing or invalid parameters (including missing `accumulate`)',
        },
        '501': {
          description:
            'Inference cost tracking is not enabled (`INFERENCE_COST_ENABLED` is not set to `true`)',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          window: Type.String(),
          accumulate: Type.Union([
            Type.Literal('hour'),
            Type.Literal('day'),
            Type.Literal('week'),
            Type.Literal('month'),
          ]),
          costBasis: Type.Optional(
            Type.Union([Type.Literal('allocation'), Type.Literal('usage')], {
              default: 'allocation',
            }),
          ),
          aggregate: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
