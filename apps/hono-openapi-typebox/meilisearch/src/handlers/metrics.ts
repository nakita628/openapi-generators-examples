import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ResponseErrorSchema } from '../components'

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

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    tags: ['Stats'],
    summary: 'Get prometheus metrics',
    description:
      'Retrieve metrics on the engine. See https://www.meilisearch.com/docs/learn/experimental/metrics\nCurrently, [the feature is experimental](https://www.meilisearch.com/docs/learn/experimental/overview)\nwhich means it must be enabled.',
    operationId: 'get_metrics',
    responses: {
      '200': {
        description: 'The metrics of the instance',
        content: {
          'text/plain': {
            schema: resolver(toStandardSchemaV1(Type.String())),
            example:
              '\n# HELP meilisearch_db_size_bytes Meilisearch DB Size In Bytes\n# TYPE meilisearch_db_size_bytes gauge\nmeilisearch_db_size_bytes 1130496\n# HELP meilisearch_http_requests_total Meilisearch HTTP requests total\n# TYPE meilisearch_http_requests_total counter\nmeilisearch_http_requests_total{method="GET",path="/metrics",status="400"} 1\nmeilisearch_http_requests_total{method="PATCH",path="/experimental-features",status="200"} 1\n# HELP meilisearch_http_response_time_seconds Meilisearch HTTP response times\n# TYPE meilisearch_http_response_time_seconds histogram\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="0.005"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="0.01"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="0.025"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="0.05"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="0.075"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="0.1"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="0.25"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="0.5"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="0.75"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="1"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="2.5"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="5"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="7.5"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="10"} 0\nmeilisearch_http_response_time_seconds_bucket{method="GET",path="/metrics",le="+Inf"} 0\nmeilisearch_http_response_time_seconds_sum{method="GET",path="/metrics"} 0\nmeilisearch_http_response_time_seconds_count{method="GET",path="/metrics"} 0\n# HELP meilisearch_index_count Meilisearch Index Count\n# TYPE meilisearch_index_count gauge\nmeilisearch_index_count 1\n# HELP meilisearch_index_docs_count Meilisearch Index Docs Count\n# TYPE meilisearch_index_docs_count gauge\nmeilisearch_index_docs_count{index="mieli"} 2\n# HELP meilisearch_is_indexing Meilisearch Is Indexing\n# TYPE meilisearch_is_indexing gauge\nmeilisearch_is_indexing 0\n# HELP meilisearch_last_update Meilisearch Last Update\n# TYPE meilisearch_last_update gauge\nmeilisearch_last_update 1726675964\n# HELP meilisearch_nb_tasks Meilisearch Number of tasks\n# TYPE meilisearch_nb_tasks gauge\nmeilisearch_nb_tasks{kind="indexes",value="mieli"} 39\nmeilisearch_nb_tasks{kind="statuses",value="canceled"} 0\nmeilisearch_nb_tasks{kind="statuses",value="enqueued"} 0\nmeilisearch_nb_tasks{kind="statuses",value="failed"} 4\nmeilisearch_nb_tasks{kind="statuses",value="processing"} 0\nmeilisearch_nb_tasks{kind="statuses",value="succeeded"} 35\nmeilisearch_nb_tasks{kind="types",value="documentAdditionOrUpdate"} 9\nmeilisearch_nb_tasks{kind="types",value="documentDeletion"} 0\nmeilisearch_nb_tasks{kind="types",value="documentEdition"} 0\nmeilisearch_nb_tasks{kind="types",value="dumpCreation"} 0\nmeilisearch_nb_tasks{kind="types",value="indexCreation"} 0\nmeilisearch_nb_tasks{kind="types",value="indexDeletion"} 8\nmeilisearch_nb_tasks{kind="types",value="indexSwap"} 0\nmeilisearch_nb_tasks{kind="types",value="indexUpdate"} 0\nmeilisearch_nb_tasks{kind="types",value="settingsUpdate"} 22\nmeilisearch_nb_tasks{kind="types",value="snapshotCreation"} 0\nmeilisearch_nb_tasks{kind="types",value="taskCancelation"} 0\nmeilisearch_nb_tasks{kind="types",value="taskDeletion"} 0\n# HELP meilisearch_used_db_size_bytes Meilisearch Used DB Size In Bytes\n# TYPE meilisearch_used_db_size_bytes gauge\nmeilisearch_used_db_size_bytes 409600\n',
          },
        },
      },
      '401': {
        description: 'The authorization header is missing',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
            example: {
              message:
                'The Authorization header is missing. It must use the bearer authorization method.',
              code: 'missing_authorization_header',
              type: 'auth',
              link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
            },
          },
        },
      },
    },
    security: [{ Bearer: ['metrics.get', 'metrics.*', '*'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
