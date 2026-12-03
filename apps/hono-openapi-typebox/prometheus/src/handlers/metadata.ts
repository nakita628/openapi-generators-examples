import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, MetadataOutputBodySchema } from '../components'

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

export const metadataHandler = new Hono().get(
  '/metadata',
  describeRoute({
    tags: ['metadata'],
    summary: 'Get metadata',
    operationId: 'get-metadata',
    responses: {
      '200': {
        description: 'Metric metadata retrieved successfully.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MetadataOutputBodySchema)),
            examples: {
              metricMetadata: {
                summary: 'Metadata for metrics',
                value: {
                  data: {
                    go_gc_stack_starting_size_bytes: [
                      {
                        help: 'The stack size of new goroutines. Sourced from /gc/stack/starting-size:bytes.',
                        type: 'gauge',
                        unit: '',
                      },
                    ],
                    prometheus_rule_group_iterations_missed_total: [
                      {
                        help: 'The total number of rule group evaluations missed due to slow rule group evaluation.',
                        type: 'counter',
                        unit: '',
                      },
                    ],
                    prometheus_sd_updates_total: [
                      {
                        help: 'Total number of update events sent to the SD consumers.',
                        type: 'counter',
                        unit: '',
                      },
                    ],
                  },
                  status: 'success',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error retrieving metadata.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
            examples: {
              tsdbNotReady: {
                summary: 'TSDB not ready',
                value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
              },
            },
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit_per_metric: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metric: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
