import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  HttpErrorOutSchema,
  HTTPValidationErrorSchema,
  AppPortalAccessInSchema,
  ApplicationInSchema,
  AppPortalAccessOutSchema,
  ApplicationOutSchema,
  OrderingSchema,
  ListResponseApplicationOutSchema,
  ApplicationPatchSchema,
  EndpointInSchema,
  EndpointOutSchema,
  ListResponseEndpointOutSchema,
  EndpointUpdateSchema,
  EndpointPatchSchema,
  EndpointSecretOutSchema,
  EndpointSecretRotateInSchema,
  EndpointStatsSchema,
  EventExampleInSchema,
  MessageOutSchema,
  RecoverInSchema,
  RecoverOutSchema,
  EndpointHeadersOutSchema,
  EndpointHeadersPatchInSchema,
  EndpointHeadersInSchema,
  EventTypeInSchema,
  EventTypeOutSchema,
  ListResponseEventTypeOutSchema,
  EventTypeUpdateSchema,
  EventTypePatchSchema,
  MessageInSchema,
  ListResponseMessageOutSchema,
  BulkExpungeContentsInSchema,
  BulkExpungeContentsOutSchema,
  MessageAttemptOutSchema,
  MessageStatusSchema,
  ListResponseMessageEndpointOutSchema,
  EmptyResponseSchema,
  ListResponseEndpointMessageOutSchema,
  StatusCodeClassSchema,
  ListResponseMessageAttemptOutSchema,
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
    '/api/v1/health/ping',
    describeRoute({ responses: { '204': { description: 'no content' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/v1/health/ping',
    describeRoute({ responses: { '204': { description: 'no content' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/health',
    describeRoute({
      tags: ['Health'],
      summary: 'Health',
      description: 'Verify the API server is up and running.',
      operationId: 'v1.health.get',
      responses: {
        '204': { description: 'no content' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/v1/health',
    describeRoute({
      tags: ['Health'],
      summary: 'Health',
      description: 'Verify the API server is up and running.',
      operationId: 'v1.health.get',
      responses: {
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/logout',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Logout',
      description: '\nLogout an app token.\n\nTrying to log out other tokens will fail.\n',
      operationId: 'logout_api_v1_auth_logout__post',
      responses: { '204': { description: 'no content' } },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app-portal-access/:app_id',
    describeRoute({
      tags: ['Authentication'],
      summary: 'App Portal Access',
      description:
        'Use this function to get magic links (and authentication codes) for connecting your users to the Consumer Application Portal.',
      operationId: 'v1.authentication.app-portal-access',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPortalAccessOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AppPortalAccessInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app',
    describeRoute({
      tags: ['Application'],
      summary: 'List Applications',
      description: "List of all the organization's applications.",
      operationId: 'v1.application.list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseApplicationOutSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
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
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          iterator: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The iterator returned from a prior invocation',
                examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
              }),
              Type.Null(),
            ]),
          ),
          order: Type.Optional(Type.Union([OrderingSchema, Type.Null()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app',
    describeRoute({
      tags: ['Application'],
      summary: 'Create Application',
      description: 'Create a new application.',
      operationId: 'v1.application.create',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationOutSchema)) },
          },
        },
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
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
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ApplicationInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id',
    describeRoute({
      tags: ['Application'],
      summary: 'Get Application',
      description: 'Get an application.',
      operationId: 'v1.application.get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id',
    describeRoute({
      tags: ['Application'],
      summary: 'Update Application',
      description: 'Update an application.',
      operationId: 'v1.application.update',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationOutSchema)) },
          },
        },
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApplicationInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id',
    describeRoute({
      tags: ['Application'],
      summary: 'Delete Application',
      description: 'Delete an application.',
      operationId: 'v1.application.delete',
      responses: {
        '204': { description: 'no content' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id',
    describeRoute({
      tags: ['Application'],
      summary: 'Patch Application',
      description: 'Partially update an application.',
      operationId: 'patch_application',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ApplicationPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'List Endpoints',
      description: "List the application's endpoints.",
      operationId: 'v1.endpoint.list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseEndpointOutSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          iterator: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The iterator returned from a prior invocation',
                examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
              }),
              Type.Null(),
            ]),
          ),
          order: Type.Optional(Type.Union([OrderingSchema, Type.Null()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Create Endpoint',
      description:
        'Create a new endpoint for the application.\n\nWhen `secret` is `null` the secret is automatically generated (recommended)',
      operationId: 'v1.endpoint.create',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(EndpointInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Get Endpoint',
      description: 'Get an endpoint.',
      operationId: 'v1.endpoint.get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Update Endpoint',
      description: 'Update an endpoint.',
      operationId: 'v1.endpoint.update',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointOutSchema)) },
          },
        },
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EndpointUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Delete Endpoint',
      description: 'Delete an endpoint.',
      operationId: 'v1.endpoint.delete',
      responses: {
        '204': { description: 'no content' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Patch Endpoint',
      description: 'Partially update an endpoint.',
      operationId: 'patch_endpoint',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EndpointPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Get Endpoint Secret',
      description:
        "Get the endpoint's signing secret.\n\nThis is used to verify the authenticity of the webhook.\nFor more information please refer to [the consuming webhooks docs](https://docs.svix.com/consuming-webhooks/).",
      operationId: 'v1.endpoint.get-secret',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointSecretOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Rotate Endpoint Secret',
      description:
        "Rotates the endpoint's signing secret.  The previous secret will be valid for the next 24 hours.",
      operationId: 'v1.endpoint.rotate-secret',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointSecretOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(EndpointSecretRotateInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Endpoint Stats',
      description: 'Get basic statistics for the endpoint.',
      operationId: 'v1.endpoint.get-stats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointStatsSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/send-example',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Send Event Type Example Message',
      description: 'Send an example message for an event',
      operationId: 'v1.endpoint.send-example',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(EventExampleInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/recover',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Recover Failed Webhooks',
      description: 'Resend all failed messages since a given time.',
      operationId: 'v1.endpoint.recover',
      responses: {
        '202': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RecoverOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(RecoverInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Get Endpoint Headers',
      description: 'Get the additional headers to be sent with the webhook',
      operationId: 'v1.endpoint.get-headers',
      responses: {
        '200': {
          description:
            'The value of the headers is returned in the `headers` field.\n\nSensitive headers that have been redacted are returned in the sensitive field.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndpointHeadersOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Update Endpoint Headers',
      description: 'Set the additional headers to be sent with the webhook',
      operationId: 'v1.endpoint.update-headers',
      responses: {
        '204': { description: 'no content' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EndpointHeadersInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Patch Endpoint Headers',
      description: 'Partially set the additional headers to be sent with the webhook',
      operationId: 'v1.endpoint.patch-headers',
      responses: {
        '204': { description: 'no content' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EndpointHeadersPatchInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type',
    describeRoute({
      tags: ['Event Type'],
      summary: 'List Event Types',
      description: 'Return the list of event types.',
      operationId: 'v1.event-type.list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseEventTypeOutSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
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
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          iterator: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 256,
                description: 'The iterator returned from a prior invocation',
                examples: ['user.signup'],
              }),
              Type.Null(),
            ]),
          ),
          order: Type.Optional(Type.Union([OrderingSchema, Type.Null()])),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/event-type',
    describeRoute({
      tags: ['Event Type'],
      summary: 'Create Event Type',
      description:
        'Create new or unarchive existing event type.\n\nUnarchiving an event type will allow endpoints to filter on it and messages to be sent with it.\nEndpoints filtering on the event type before archival will continue to filter on it.\nThis operation does not preserve the description and schemas.',
      operationId: 'v1.event-type.create',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventTypeOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(EventTypeInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/:event_type_name',
    describeRoute({
      tags: ['Event Type'],
      summary: 'Get Event Type',
      description: 'Get an event type.',
      operationId: 'v1.event-type.get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventTypeOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/event-type/:event_type_name',
    describeRoute({
      tags: ['Event Type'],
      summary: 'Update Event Type',
      description: 'Update an event type.',
      operationId: 'v1.event-type.update',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventTypeOutSchema)) },
          },
        },
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventTypeOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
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
    validator('json', toStandardSchemaV1(EventTypeUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/event-type/:event_type_name',
    describeRoute({
      tags: ['Event Type'],
      summary: 'Delete Event Type',
      description:
        'Archive an event type.\n\nEndpoints already configured to filter on an event type will continue to do so after archival.\nHowever, new messages can not be sent with it and endpoints can not filter on it.\nAn event type can be unarchived with the\n[create operation](#operation/create_event_type_api_v1_event_type__post).',
      operationId: 'v1.event-type.delete',
      responses: {
        '204': { description: 'no content' },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/event-type/:event_type_name',
    describeRoute({
      tags: ['Event Type'],
      summary: 'Patch Event Type',
      description: 'Partially update an event type.',
      operationId: 'patch_event_type',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventTypeOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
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
    validator('json', toStandardSchemaV1(EventTypePatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg',
    describeRoute({
      tags: ['Message'],
      summary: 'List Messages',
      description:
        "List all of the application's messages.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.\nThe `after` parameter lets you filter all items created after a certain date and is ignored if an iterator is passed.\n`before` and `after` cannot be used simultaneously.",
      operationId: 'v1.message.list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseMessageOutSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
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
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          iterator: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The iterator returned from a prior invocation',
                examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
              }),
              Type.Null(),
            ]),
          ),
          channel: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 128,
                description: 'Filter response based on the channel',
                examples: ['project_1337'],
              }),
              Type.Null(),
            ]),
          ),
          before: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'Only include items created before a certain date',
              }),
              Type.Null(),
            ]),
          ),
          after: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'Only include items created after a certain date',
              }),
              Type.Null(),
            ]),
          ),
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
          event_types: Type.Optional(
            Type.Union([
              Type.Array(
                Type.String({
                  pattern: '^[a-zA-Z0-9\\-_.]+$',
                  maxLength: 256,
                  examples: ['user.signup'],
                }),
                { uniqueItems: true, description: 'Filter response based on the event type' },
              ),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg',
    describeRoute({
      tags: ['Message'],
      summary: 'Create Message',
      description:
        "Creates a new message and dispatches it to all of the application's endpoints.\n\nThe `eventId` is an optional custom unique ID. It's verified to be unique only up to a day, after that no verification will be made.\nIf a message with the same `eventId` already exists for any application in your environment, a 409 conflict error will be returned.\n\nThe `eventType` indicates the type and schema of the event. All messages of a certain `eventType` are expected to have the same schema. Endpoints can choose to only listen to specific event types.\nMessages can also have `channels`, which similar to event types let endpoints filter by them. Unlike event types, messages can have multiple channels, and channels don't imply a specific message content or schema.\n\nThe `payload` property is the webhook's body (the actual webhook message). Svix supports payload sizes of up to ~350kb, though it's generally a good idea to keep webhook payloads small, probably no larger than 40kb.",
      operationId: 'v1.message.create',
      responses: {
        '202': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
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
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(MessageInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id',
    describeRoute({
      tags: ['Message'],
      summary: 'Get Message',
      description: 'Get a message by its ID or eventID.',
      operationId: 'v1.message.get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-msg-identifier'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/content',
    describeRoute({
      tags: ['Message'],
      summary: 'Expunge Message Content',
      description:
        "Delete the given message's payload. Useful in cases when a message was accidentally sent with sensitive content.\n\nThe message can't be replayed or resent once its payload has been deleted (or has expired).",
      operationId: 'v1.message.expunge-content',
      responses: {
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-msg-identifier'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/bulk-expunge',
    describeRoute({
      tags: ['Message'],
      summary: 'Bulk Expunge Message Content',
      description:
        "Delete the payloads from the given messages under the current application\n\nUseful in cases when a message was accidentally sent with sensitive content.\nA message can't be replayed or resent once its payload has been deleted\n(or has expired).",
      operationId: 'v1.message.bulk-expunge-content',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkExpungeContentsOutSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(BulkExpungeContentsInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id',
    describeRoute({
      tags: ['Message Attempt'],
      summary: 'Get Messageattempt',
      description: '`msg_id`: Use a message id or a message `eventId`',
      operationId: 'v1.message-attempt.get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageAttemptOutSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-msg-identifier'],
          }),
          attempt_id: Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content',
    describeRoute({
      tags: ['Message Attempt'],
      summary: 'Expunge Attempt Content',
      description:
        "Deletes the given attempt's response body. Useful when an endpoint accidentally returned sensitive content.",
      operationId: 'v1.message-attempt.expunge-content',
      responses: {
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-msg-identifier'],
          }),
          attempt_id: Type.String({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint',
    describeRoute({
      tags: ['Message Attempt'],
      summary: 'List Attempted Destinations',
      description: '`msg_id`: Use a message id or a message `eventId`',
      operationId: 'v1.message-attempt.list-attempted-destinations',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseMessageEndpointOutSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-msg-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          iterator: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The iterator returned from a prior invocation',
                examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend',
    describeRoute({
      tags: ['Message Attempt'],
      summary: 'Resend Webhook',
      description: 'Resend a message to the specified endpoint.',
      operationId: 'v1.message-attempt.resend',
      responses: {
        '202': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmptyResponseSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-msg-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg',
    describeRoute({
      tags: ['Message Attempt'],
      summary: 'List Attempted Messages',
      description:
        'List messages for a particular endpoint. Additionally includes metadata about the latest message attempt.\n\nThe `before` parameter lets you filter all items created before a certain date and is ignored if an iterator is passed.',
      operationId: 'v1.message-attempt.list-attempted-messages',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseEndpointMessageOutSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          iterator: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The iterator returned from a prior invocation',
                examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
              }),
              Type.Null(),
            ]),
          ),
          channel: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 128,
                description: 'Filter response based on the channel',
                examples: ['project_1337'],
              }),
              Type.Null(),
            ]),
          ),
          status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
          before: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'Only include items created before a certain date',
              }),
              Type.Null(),
            ]),
          ),
          after: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'Only include items created after a certain date',
              }),
              Type.Null(),
            ]),
          ),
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
          event_types: Type.Optional(
            Type.Union([
              Type.Array(
                Type.String({
                  pattern: '^[a-zA-Z0-9\\-_.]+$',
                  maxLength: 256,
                  examples: ['user.signup'],
                }),
                { uniqueItems: true, description: 'Filter response based on the event type' },
              ),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/endpoint/:endpoint_id',
    describeRoute({
      tags: ['Message Attempt'],
      summary: 'List Attempts By Endpoint',
      description: 'List attempts by endpoint id',
      operationId: 'v1.message-attempt.list-by-endpoint',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseMessageAttemptOutSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          endpoint_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-ep-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          iterator: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The iterator returned from a prior invocation',
                examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
              }),
              Type.Null(),
            ]),
          ),
          status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
          status_code_class: Type.Optional(Type.Union([StatusCodeClassSchema, Type.Null()])),
          channel: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 128,
                description: 'Filter response based on the channel',
                examples: ['project_1337'],
              }),
              Type.Null(),
            ]),
          ),
          before: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'Only include items created before a certain date',
              }),
              Type.Null(),
            ]),
          ),
          after: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'Only include items created after a certain date',
              }),
              Type.Null(),
            ]),
          ),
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
          event_types: Type.Optional(
            Type.Union([
              Type.Array(
                Type.String({
                  pattern: '^[a-zA-Z0-9\\-_.]+$',
                  maxLength: 256,
                  examples: ['user.signup'],
                }),
                { uniqueItems: true, description: 'Filter response based on the event type' },
              ),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/msg/:msg_id',
    describeRoute({
      tags: ['Message Attempt'],
      summary: 'List Attempts By Msg',
      description: 'List attempts by message id',
      operationId: 'v1.message-attempt.list-by-msg',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResponseMessageAttemptOutSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HttpErrorOutSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-app-identifier'],
          }),
          msg_id: Type.String({
            pattern: '^[a-zA-Z0-9\\-_.]+$',
            minLength: 1,
            maxLength: 256,
            examples: ['unique-msg-identifier'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          iterator: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The iterator returned from a prior invocation',
                examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
              }),
              Type.Null(),
            ]),
          ),
          status: Type.Optional(Type.Union([MessageStatusSchema, Type.Null()])),
          status_code_class: Type.Optional(Type.Union([StatusCodeClassSchema, Type.Null()])),
          channel: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                maxLength: 128,
                description: 'Filter response based on the channel',
                examples: ['project_1337'],
              }),
              Type.Null(),
            ]),
          ),
          endpoint_id: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[a-zA-Z0-9\\-_.]+$',
                minLength: 1,
                maxLength: 256,
                description: 'Filter the attempts based on the attempted endpoint',
                examples: ['unique-ep-identifier'],
              }),
              Type.Null(),
            ]),
          ),
          before: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'Only include items created before a certain date',
              }),
              Type.Null(),
            ]),
          ),
          after: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'Only include items created after a certain date',
              }),
              Type.Null(),
            ]),
          ),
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
          event_types: Type.Optional(
            Type.Union([
              Type.Array(
                Type.String({
                  pattern: '^[a-zA-Z0-9\\-_.]+$',
                  maxLength: 256,
                  examples: ['user.signup'],
                }),
                { uniqueItems: true, description: 'Filter response based on the event type' },
              ),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
