import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiLogsPaginatedSchema,
  ApiLogSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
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

export const apiLogsHandler = new Hono()
  .get(
    '/api_logs',
    describeRoute({
      tags: ['api_logs'],
      summary: 'List all API logs',
      description:
        "This endpoint retrieves all existing API logs, which represent the requests made to Lago's API. Logs are returned from the most recent to the oldest. Logs older than the retention period of your organization are left out. The retention period is 30 days unless another one was set for your organization.",
      operationId: 'findAllApiLogs',
      responses: {
        '200': {
          description: 'List of API logs',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiLogsPaginatedSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          per_page: Type.Optional(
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
          from_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-09'] })),
          to_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-08-09'] })),
          'http_methods[]': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('post'),
                Type.Literal('put'),
                Type.Literal('patch'),
                Type.Literal('delete'),
              ]),
              { examples: [['post', 'put']] },
            ),
          ),
          'http_statuses[]': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 100,
                      () => 'must be >= 100',
                    ),
                    (value) => Number(value) <= 599,
                    () => 'must be <= 599',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ]),
              { examples: [['failed', 'succeeded', 404]] },
            ),
          ),
          api_version: Type.Optional(Type.String({ examples: ['v1'] })),
          'request_paths[]': Type.Optional(
            Type.Array(Type.String(), {
              examples: [['/api/v1/billable_metrics', '*billable_metrics*']],
            }),
          ),
          'clients[]': Type.Optional(
            Type.Array(Type.String(), { examples: [['Lago Ruby v1.26.0']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_logs/:request_id',
    describeRoute({
      tags: ['api_logs'],
      summary: 'Retrieve an API log',
      description:
        "This endpoint retrieves an existing API log, which represents a request made to Lago's API. The API log is identified by its request id.",
      operationId: 'findApiLog',
      responses: {
        '200': {
          description: 'API log',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiLogSchema)) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          request_id: Type.String({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
