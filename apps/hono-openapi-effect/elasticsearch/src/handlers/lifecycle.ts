import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TypesDurationValueUnitMillisSchema,
  IndicesGetDataLifecycleStatsDataStreamStatsSchema,
} from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data_stream_count: Schema.Number.annotate({
                    description:
                      'The count of data streams currently being managed by the data stream lifecycle.',
                  }),
                  data_streams: Schema.Array(
                    IndicesGetDataLifecycleStatsDataStreamStatsSchema,
                  ).annotate({
                    description:
                      'Information about the data streams that are managed by the data stream lifecycle.',
                  }),
                  last_run_duration_in_millis: Schema.optionalKey(
                    TypesDurationValueUnitMillisSchema.annotate({
                      description: 'The duration of the last data stream lifecycle execution.',
                    }),
                  ),
                  time_between_starts_in_millis: Schema.optionalKey(
                    TypesDurationValueUnitMillisSchema.annotate({
                      description:
                        'The time that passed between the start of the last two data stream lifecycle executions.\nThis value should amount approximately to `data_streams.lifecycle.poll_interval`.',
                    }),
                  ),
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
