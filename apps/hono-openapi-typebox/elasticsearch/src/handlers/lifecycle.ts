import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesDurationValueUnitMillisSchema,
  IndicesGetDataLifecycleStatsDataStreamStatsSchema,
} from '../components'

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

export const lifecycleHandler = new Hono().get(
  '/_lifecycle/stats',
  describeRoute({
    tags: ['data stream'],
    summary: 'Get data stream lifecycle stats',
    description:
      'Get statistics about the data streams that are managed by a data stream lifecycle.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
    externalDocs: {
      description: 'About data stream lifecycle',
      url: 'https://www.elastic.co/docs/manage-data/lifecycle/data-stream',
      'x-previousVersionUrl':
        'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/data-streams-get-lifecycle-stats.html',
    },
    operationId: 'indices-get-data-lifecycle-stats',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data_stream_count: Type.Number({
                    description:
                      'The count of data streams currently being managed by the data stream lifecycle.',
                  }),
                  data_streams: Type.Array(IndicesGetDataLifecycleStatsDataStreamStatsSchema, {
                    description:
                      'Information about the data streams that are managed by the data stream lifecycle.',
                  }),
                  last_run_duration_in_millis: Type.Optional(TypesDurationValueUnitMillisSchema),
                  time_between_starts_in_millis: Type.Optional(TypesDurationValueUnitMillisSchema),
                }),
              ),
            ),
            examples: {
              IndicesGetDataLifecycleStatsResponseExample1: {
                description: 'A successful response for `GET _lifecycle/stats?human&pretty`',
                value:
                  '{\n  "last_run_duration_in_millis": 2,\n  "last_run_duration": "2ms",\n  "time_between_starts_in_millis": 9998,\n  "time_between_starts": "9.99s",\n  "data_streams_count": 2,\n  "data_streams": [\n    {\n      "name": "my-data-stream",\n      "backing_indices_in_total": 2,\n      "backing_indices_in_error": 0\n    },\n    {\n      "name": "my-other-stream",\n      "backing_indices_in_total": 2,\n      "backing_indices_in_error": 1\n    }\n  ]\n}',
              },
            },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
