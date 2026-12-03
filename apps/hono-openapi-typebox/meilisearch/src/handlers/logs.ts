import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GetLogsSchema, ResponseErrorSchema, UpdateStderrLogsSchema } from '../components'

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

export const logsHandler = new Hono()
  .post(
    '/logs/stderr',
    describeRoute({
      tags: ['Logs'],
      summary: 'Update target of the console logs',
      description:
        'This route lets you specify at runtime the level of the console logs outputted on stderr.',
      operationId: 'update_stderr_target',
      responses: {
        '204': { description: 'The console logs have been updated' },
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
    validator('json', toStandardSchemaV1(UpdateStderrLogsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/logs/stream',
    describeRoute({
      tags: ['Logs'],
      summary: 'Retrieve logs',
      description:
        "Stream logs over HTTP. The format of the logs depends on the configuration specified in the payload.\nThe logs are sent as multi-part, and the stream never stops, so make sure your clients correctly handle that.\nTo make the server stop sending you logs, you can call the `DELETE /logs/stream` route.\n\nThere can only be one listener at a timeand an error will be returned if you call this route while it's being used by another client.",
      operationId: 'get_logs',
      responses: {
        '200': {
          description: 'Logs are being returned',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String())),
              example:
                '\n2024-10-08T13:35:02.643750Z  WARN HTTP request{method=GET host="localhost:7700" route=/metrics query_parameters= user_agent=HTTPie/3.2.3 status_code=400 error=Getting metrics requires enabling the `metrics` experimental feature. See https://github.com/meilisearch/product/discussions/625}: tracing_actix_web::middleware: Error encountered while processing the incoming HTTP request: ResponseError { code: 400, message: "Getting metrics requires enabling the `metrics` experimental feature. See https://github.com/meilisearch/product/discussions/625", error_code: "feature_not_enabled", error_type: "invalid_request", error_link: "https://docs.meilisearch.com/errors#feature_not_enabled" }\n2024-10-08T13:35:02.644191Z  INFO HTTP request{method=GET host="localhost:7700" route=/metrics query_parameters= user_agent=HTTPie/3.2.3 status_code=400 error=Getting metrics requires enabling the `metrics` experimental feature. See https://github.com/meilisearch/product/discussions/625}: meilisearch: close time.busy=1.66ms time.idle=658µs\n2024-10-08T13:35:18.564152Z  INFO HTTP request{method=PATCH host="localhost:7700" route=/experimental-features query_parameters= user_agent=curl/8.6.0 status_code=200}: meilisearch: close time.busy=1.17ms time.idle=127µs\n2024-10-08T13:35:23.094987Z  INFO HTTP request{method=GET host="localhost:7700" route=/metrics query_parameters= user_agent=HTTPie/3.2.3 status_code=200}: meilisearch: close time.busy=2.12ms time.idle=595µs\n',
            },
          },
        },
        '400': {
          description: 'The route is already being used',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message: 'The `/logs/stream` route is currently in use by someone else.',
                code: 'bad_request',
                type: 'invalid_request',
                link: 'https://docs.meilisearch.com/errors#bad_request',
              },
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
    validator('json', toStandardSchemaV1(GetLogsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/stream',
    describeRoute({
      tags: ['Logs'],
      summary: 'Stop retrieving logs',
      description:
        'Call this route to make the engine stops sending logs through the `POST /logs/stream` route.',
      operationId: 'cancel_logs',
      responses: {
        '204': { description: 'Logs are being returned' },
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
