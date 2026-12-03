import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AppPortalAccessInSchema,
  AppPortalAccessOutSchema,
  ApplicationInSchema,
  ApplicationOutSchema,
  ApplicationTokenExpireInSchema,
  BackgroundTaskOutSchema,
  DashboardAccessOutSchema,
  EndpointHeadersInSchema,
  EndpointHeadersOutSchema,
  EndpointHeadersPatchInSchema,
  EndpointInSchema,
  EndpointOutSchema,
  EndpointSecretOutSchema,
  EndpointSecretRotateInSchema,
  EndpointStatsSchema,
  EndpointTransformationInSchema,
  EndpointTransformationOutSchema,
  EndpointUpdateSchema,
  EventTypeInSchema,
  EventTypeOutSchema,
  EventTypeUpdateSchema,
  HTTPValidationErrorSchema,
  HttpErrorOutSchema,
  IntegrationInSchema,
  IntegrationKeyOutSchema,
  IntegrationOutSchema,
  IntegrationUpdateSchema,
  ListResponseApplicationOutSchema,
  ListResponseBackgroundTaskOutSchema,
  ListResponseEndpointMessageOutSchema,
  ListResponseEndpointOutSchema,
  ListResponseEventTypeOutSchema,
  ListResponseIntegrationOutSchema,
  ListResponseMessageAttemptEndpointOutSchema,
  ListResponseMessageAttemptOutSchema,
  ListResponseMessageEndpointOutSchema,
  ListResponseMessageOutSchema,
  MessageAttemptOutSchema,
  MessageInSchema,
  MessageOutSchema,
  MessageStatusSchema,
  OrderingSchema,
  RecoverInSchema,
  RecoverOutSchema,
  ReplayInSchema,
  ReplayOutSchema,
  StatusCodeClassSchema,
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

export const apiHandler = new Hono()
  .get(
    '/api/v1/app/',
    describeRoute({
      description: "List of all the organization's applications.",
      operationId: 'list_applications_api_v1_app__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseApplicationOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Applications',
      tags: ['Application'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterator: Type.Optional(
            Type.Union([
              Type.String({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([OrderingSchema], { default: 'descending' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/',
    describeRoute({
      description: 'Create a new application.',
      operationId: 'create_application_api_v1_app__post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationOutSchema)) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Create Application',
      tags: ['Application'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_if_exists: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApplicationInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/',
    describeRoute({
      description: 'Get an application.',
      operationId: 'get_application_api_v1_app__app_id___get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Application',
      tags: ['Application'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/',
    describeRoute({
      description: 'Update an application.',
      operationId: 'update_application_api_v1_app__app_id___put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationOutSchema)) },
          },
          description: 'Successful Response',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationOutSchema)) },
          },
          description: 'Created',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update Application',
      tags: ['Application'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApplicationInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/',
    describeRoute({
      description: 'Delete an application.',
      operationId: 'delete_application_api_v1_app__app_id___delete',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete Application',
      tags: ['Application'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/endpoint/:endpoint_id/',
    describeRoute({
      description: 'List attempts by endpoint id',
      operationId:
        'list_attempts_by_endpoint_api_v1_app__app_id__attempt_endpoint__endpoint_id___get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseMessageAttemptOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempts By Endpoint',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterator: Type.Optional(
            Type.Union([
              Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
          status_code_class: Type.Optional(Type.Union([StatusCodeClassSchema, Type.Null()])),
          event_types: Type.Optional(
            Type.Union([
              Type.Array(
                Type.String({
                  pattern: '^[a-zA-Z0-9\\-_.]+$',
                  maxLength: 256,
                  examples: ['user.signup'],
                }),
              ),
              Type.Null(),
            ]),
          ),
          channel: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 128,
                examples: ['project_1337'],
              }),
              Type.Null(),
            ]),
          ),
          before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/msg/:msg_id/',
    describeRoute({
      description: 'List attempts by message id',
      operationId: 'list_attempts_by_msg_api_v1_app__app_id__attempt_msg__msg_id___get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseMessageAttemptOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempts By Msg',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                minLength: 1,
                maxLength: 256,
                description: "The endpoint's ID or UID",
                examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
              }),
              Type.Null(),
            ]),
          ),
          iterator: Type.Optional(
            Type.Union([
              Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
          status_code_class: Type.Optional(Type.Union([StatusCodeClassSchema, Type.Null()])),
          event_types: Type.Optional(
            Type.Union([
              Type.Array(
                Type.String({
                  pattern: '^[a-zA-Z0-9\\-_.]+$',
                  maxLength: 256,
                  examples: ['user.signup'],
                }),
              ),
              Type.Null(),
            ]),
          ),
          channel: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 128,
                examples: ['project_1337'],
              }),
              Type.Null(),
            ]),
          ),
          before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/',
    describeRoute({
      description: "List the application's endpoints.",
      operationId: 'list_endpoints_api_v1_app__app_id__endpoint__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseEndpointOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Endpoints',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterator: Type.Optional(
            Type.Union([
              Type.String({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([OrderingSchema], { default: 'descending' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/',
    describeRoute({
      description:
        'Create a new endpoint for the application.\n\nWhen `secret` is `null` the secret is automatically generated (recommended)',
      operationId: 'create_endpoint_api_v1_app__app_id__endpoint__post',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Create Endpoint',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EndpointInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    describeRoute({
      description: 'Get an application.',
      operationId: 'get_endpoint_api_v1_app__app_id__endpoint__endpoint_id___get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Endpoint',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    describeRoute({
      description: 'Update an endpoint.',
      operationId: 'update_endpoint_api_v1_app__app_id__endpoint__endpoint_id___put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointOutSchema)) },
          },
          description: 'Successful Response',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointOutSchema)) },
          },
          description: 'Created',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update Endpoint',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EndpointUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    describeRoute({
      description: 'Delete an endpoint.',
      operationId: 'delete_endpoint_api_v1_app__app_id__endpoint__endpoint_id___delete',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete Endpoint',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    describeRoute({
      description: 'Get the additional headers to be sent with the webhook',
      operationId: 'get_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointHeadersOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Endpoint Headers',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    describeRoute({
      description: 'Set the additional headers to be sent with the webhook',
      operationId:
        'update_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__put',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update Endpoint Headers',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EndpointHeadersInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    describeRoute({
      description: 'Partially set the additional headers to be sent with the webhook',
      operationId:
        'patch_endpoint_headers_api_v1_app__app_id__endpoint__endpoint_id__headers__patch',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Patch Endpoint Headers',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EndpointHeadersPatchInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg/',
    describeRoute({
      description:
        'List messages for a particular endpoint. Additionally includes metadata about the latest message attempt.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.',
      operationId: 'list_attempted_messages_api_v1_app__app_id__endpoint__endpoint_id__msg__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseEndpointMessageOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempted Messages',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterator: Type.Optional(
            Type.Union([
              Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          channel: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 128,
                examples: ['project_1337'],
              }),
              Type.Null(),
            ]),
          ),
          status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
          before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/recover/',
    describeRoute({
      description: 'Resend all failed messages since a given time.',
      operationId:
        'recover_failed_webhooks_api_v1_app__app_id__endpoint__endpoint_id__recover__post',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RecoverOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Recover Failed Webhooks',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RecoverInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/replay-missing/',
    describeRoute({
      description:
        'Replays messages to the endpoint. Only messages that were created after `since` will be sent. Messages that were previously sent to the endpoint are not resent.',
      operationId:
        'replay_missing_webhooks_api_v1_app__app_id__endpoint__endpoint_id__replay_missing__post',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReplayOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Replay Missing Webhooks',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReplayInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/',
    describeRoute({
      description:
        "Get the endpoint's signing secret.\n\nThis is used to verify the authenticity of the webhook.\nFor more information please refer to [the consuming webhooks docs](https://docs.svix.com/consuming-webhooks/).",
      operationId: 'get_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointSecretOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Endpoint Secret',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate/',
    describeRoute({
      description:
        "Rotates the endpoint's signing secret.  The previous secret will be valid for the next 24 hours.",
      operationId:
        'rotate_endpoint_secret_api_v1_app__app_id__endpoint__endpoint_id__secret_rotate__post',
      responses: {
        '204': { description: 'Successful Response' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Rotate Endpoint Secret',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EndpointSecretRotateInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats/',
    describeRoute({
      description: 'Get basic statistics for the endpoint.',
      operationId: 'get_endpoint_stats_api_v1_app__app_id__endpoint__endpoint_id__stats__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointStatsSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Endpoint Stats',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          until: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/transformation/',
    describeRoute({
      description: 'Get the transformation code associated with this endpoint',
      operationId:
        'get_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndpointTransformationOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Endpoint Transformation',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/transformation/',
    describeRoute({
      description: 'Set or unset the transformation code associated with this endpoint',
      operationId:
        'set_endpoint_transformation_api_v1_app__app_id__endpoint__endpoint_id__transformation__patch',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Set Endpoint Transformation',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EndpointTransformationInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/',
    describeRoute({
      description: "List the application's integrations.",
      operationId: 'list_integrations_api_v1_app__app_id__integration__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseIntegrationOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Integrations',
      tags: ['Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterator: Type.Optional(
            Type.Union([
              Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/integration/',
    describeRoute({
      description: 'Create an integration.',
      operationId: 'create_integration_api_v1_app__app_id__integration__post',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Create Integration',
      tags: ['Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IntegrationInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/',
    describeRoute({
      description: 'Get an integration.',
      operationId: 'get_integration_api_v1_app__app_id__integration__integ_id___get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Integration',
      tags: ['Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          integ_id: Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/integration/:integ_id/',
    describeRoute({
      description: 'Update an integration.',
      operationId: 'update_integration_api_v1_app__app_id__integration__integ_id___put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update Integration',
      tags: ['Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          integ_id: Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IntegrationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/integration/:integ_id/',
    describeRoute({
      description: "Delete an integration and revoke it's key.",
      operationId: 'delete_integration_api_v1_app__app_id__integration__integ_id___delete',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete Integration',
      tags: ['Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          integ_id: Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/key/',
    describeRoute({
      description: "Get an integration's key.",
      operationId: 'get_integration_key_api_v1_app__app_id__integration__integ_id__key__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationKeyOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Integration Key',
      tags: ['Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          integ_id: Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/integration/:integ_id/key/rotate/',
    describeRoute({
      description: "Rotate the integration's key. The previous key will be immediately revoked.",
      operationId:
        'rotate_integration_key_api_v1_app__app_id__integration__integ_id__key_rotate__post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationKeyOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Rotate Integration Key',
      tags: ['Integration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          integ_id: Type.String({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/',
    describeRoute({
      description:
        "List all of the application's messages.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.\nThe `after` parameter lets you filter all items created after a certain date and is ignored if an iterator is passed.\n`before` and `after` cannot be used simultaneously.",
      operationId: 'list_messages_api_v1_app__app_id__msg__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseMessageOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Messages',
      tags: ['Message'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterator: Type.Optional(
            Type.Union([
              Type.String({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          event_types: Type.Optional(
            Type.Union([
              Type.Array(
                Type.String({
                  pattern: '^[a-zA-Z0-9\\-_.]+$',
                  maxLength: 256,
                  examples: ['user.signup'],
                }),
              ),
              Type.Null(),
            ]),
          ),
          channel: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 128,
                examples: ['project_1337'],
              }),
              Type.Null(),
            ]),
          ),
          before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/',
    describeRoute({
      description:
        "Creates a new message and dispatches it to all of the application's endpoints.\n\nThe `eventId` is an optional custom unique ID. It's verified to be unique only up to a day, after that no verification will be made.\nIf a message with the same `eventId` already exists for any application in your environment, a 409 conflict error will be returned.\n\nThe `eventType` indicates the type and schema of the event. All messages of a certain `eventType` are expected to have the same schema. Endpoints can choose to only listen to specific event types.\nMessages can also have `channels`, which similar to event types let endpoints filter by them. Unlike event types, messages can have multiple channels, and channels don't imply a specific message content or schema.\n\nThe `payload` property is the webhook's body (the actual webhook message). Svix supports payload sizes of up to ~350kb, though it's generally a good idea to keep webhook payloads small, probably no larger than 40kb.\n\nThe optional `application` property will be used to create an application if the application referenced in the path does not exist. If it does then this property is ignored.",
      operationId: 'create_message_api_v1_app__app_id__msg__post',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '413': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Request Entity Too Large',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Create Message',
      tags: ['Message'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          with_content: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MessageInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/',
    describeRoute({
      description: 'Get a message by its ID or eventID.',
      operationId: 'get_message_api_v1_app__app_id__msg__msg_id___get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Message',
      tags: ['Message'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated: Please use "List Attempts by Endpoint" and "List Attempts by Msg" instead.\n\n`msg_id`: Use a message id or a message `eventId`',
      operationId: 'list_attempts_api_v1_app__app_id__msg__msg_id__attempt__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseMessageAttemptOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempts',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterator: Type.Optional(
            Type.Union([
              Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          endpoint_id: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                minLength: 1,
                maxLength: 256,
                description: "The endpoint's ID or UID",
                examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
              }),
              Type.Null(),
            ]),
          ),
          event_types: Type.Optional(
            Type.Union([
              Type.Array(
                Type.String({
                  pattern: '^[a-zA-Z0-9\\-_.]+$',
                  maxLength: 256,
                  examples: ['user.signup'],
                }),
              ),
              Type.Null(),
            ]),
          ),
          channel: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 128,
                examples: ['project_1337'],
              }),
              Type.Null(),
            ]),
          ),
          status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
          before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/',
    describeRoute({
      description: '`msg_id`: Use a message id or a message `eventId`',
      operationId: 'get_attempt_api_v1_app__app_id__msg__msg_id__attempt__attempt_id___get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageAttemptOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Attempt',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          attempt_id: Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content/',
    describeRoute({
      description:
        "Deletes the given attempt's response body. Useful when an endpoint accidentally returned sensitive content.",
      operationId:
        'expunge_attempt_content_api_v1_app__app_id__msg__msg_id__attempt__attempt_id__content__delete',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete attempt response body',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          attempt_id: Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/content/',
    describeRoute({
      description:
        "Delete the given message's payload. Useful in cases when a message was accidentally sent with sensitive content.\n\nThe message can't be replayed or resent once its payload has been deleted or expired.",
      operationId: 'expunge_message_payload_api_v1_app__app_id__msg__msg_id__content__delete',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete message payload',
      tags: ['Message'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/',
    describeRoute({
      description: '`msg_id`: Use a message id or a message `eventId`',
      operationId: 'list_attempted_destinations_api_v1_app__app_id__msg__msg_id__endpoint__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseMessageEndpointOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempted Destinations',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterator: Type.Optional(
            Type.Union([
              Type.String({ examples: ['msgep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/attempt/',
    describeRoute({
      deprecated: true,
      description:
        'DEPRECATED: please use list_attempts with endpoint_id as a query parameter instead.\n\nList the message attempts for a particular endpoint.\n\nReturning the endpoint.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.',
      operationId:
        'list_attempts_for_endpoint_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__attempt__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseMessageAttemptEndpointOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempts For Endpoint',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterator: Type.Optional(
            Type.Union([
              Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          event_types: Type.Optional(
            Type.Union([
              Type.Array(
                Type.String({
                  pattern: '^[a-zA-Z0-9\\-_.]+$',
                  maxLength: 256,
                  examples: ['user.signup'],
                }),
              ),
              Type.Null(),
            ]),
          ),
          channel: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 128,
                examples: ['project_1337'],
              }),
              Type.Null(),
            ]),
          ),
          status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
          before: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          after: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend/',
    describeRoute({
      description: 'Resend a message to the specified endpoint.',
      operationId:
        'resend_webhook_api_v1_app__app_id__msg__msg_id__endpoint__endpoint_id__resend__post',
      responses: {
        '202': { description: 'Successful Response' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Resend Webhook',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The endpoint's ID or UID",
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The message's ID or eventID",
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app-portal-access/:app_id/',
    describeRoute({
      description:
        'Use this function to get magic links (and authentication codes) for connecting your users to the Consumer Application Portal.',
      operationId: 'get_app_portal_access_api_v1_auth_app_portal_access__app_id___post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPortalAccessOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Consumer App Portal Access',
      tags: ['Authentication'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AppPortalAccessInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app/:app_id/expire-all/',
    describeRoute({
      description: 'Expire all of the tokens associated with a specific Application',
      operationId: 'expire_all_api_v1_auth_app__app_id__expire_all__post',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Expire All',
      tags: ['Authentication'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApplicationTokenExpireInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/dashboard-access/:app_id/',
    describeRoute({
      deprecated: true,
      description:
        'DEPRECATED: Please use `app-portal-access` instead.\n\nUse this function to get magic links (and authentication codes) for connecting your users to the Consumer Application Portal.',
      operationId: 'get_dashboard_access_api_v1_auth_dashboard_access__app_id___post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DashboardAccessOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Dashboard Access',
      tags: ['Authentication'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            description: "The application's ID or UID",
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/logout/',
    describeRoute({
      description: 'Logout an app token.\n\nTrying to log out other tokens will fail.',
      operationId: 'logout_api_v1_auth_logout__post',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Logout',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/background-task/',
    describeRoute({
      description: 'List background tasks executed in the past 90 days.',
      operationId: 'list_background_tasks_api_v1_background_task__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseBackgroundTaskOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'List Background Tasks',
      tags: ['Background Tasks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterator: Type.Optional(
            Type.Union([
              Type.String({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(Type.Intersect([OrderingSchema], { default: 'descending' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/background-task/:task_id/',
    describeRoute({
      description: 'Get a background task by ID.',
      operationId: 'get_background_task_api_v1_background_task__task_id___get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BackgroundTaskOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Get Background Task',
      tags: ['Background Tasks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ task_id: Type.String({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/',
    describeRoute({
      description: 'Return the list of event types.',
      operationId: 'list_event_types_api_v1_event_type__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseEventTypeOutSchema)),
            },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Event Types',
      tags: ['Event Type'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          iterator: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 256,
                examples: ['user.signup'],
              }),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          with_content: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/event-type/',
    describeRoute({
      description:
        'Create new or unarchive existing event type.\n\nUnarchiving an event type will allow endpoints to filter on it and messages to be sent with it.\nEndpoints filtering on the event type before archival will continue to filter on it.\nThis operation does not preserve the description and schemas.',
      operationId: 'create_event_type_api_v1_event_type__post',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventTypeOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Create Event Type',
      tags: ['Event Type'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EventTypeInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/:event_type_name/',
    describeRoute({
      description: 'Get an event type.',
      operationId: 'get_event_type_api_v1_event_type__event_type_name___get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventTypeOutSchema)) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Event Type',
      tags: ['Event Type'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          event_type_name: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 256,
            examples: ['user.signup'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/event-type/:event_type_name/',
    describeRoute({
      description: 'Update an event type.',
      operationId: 'update_event_type_api_v1_event_type__event_type_name___put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventTypeOutSchema)) },
          },
          description: 'Successful Response',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventTypeOutSchema)) },
          },
          description: 'Created',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update Event Type',
      tags: ['Event Type'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          event_type_name: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 256,
            examples: ['user.signup'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EventTypeUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/event-type/:event_type_name/',
    describeRoute({
      description:
        'Archive an event type.\n\nEndpoints already configured to filter on an event type will continue to do so after archival.\nHowever, new messages can not be sent with it and endpoints can not filter on it.\nAn event type can be unarchived with the\n[create operation](#operation/create_event_type_api_v1_event_type__post).\n\nIf `expunge=true` is set then the event type is deleted instead of archived.\nThis can only be used in development environments.',
      operationId: 'delete_event_type_api_v1_event_type__event_type_name___delete',
      responses: {
        '204': { description: 'Successful Response' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Archive Event Type',
      tags: ['Event Type'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          event_type_name: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            maxLength: 256,
            examples: ['user.signup'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expunge: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/health/',
    describeRoute({
      description: 'Verify the API server is up and running.',
      operationId: 'health_api_v1_health__get',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Health',
      tags: ['Health'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.Union([
              Type.String({ description: "The request's idempotency key" }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
