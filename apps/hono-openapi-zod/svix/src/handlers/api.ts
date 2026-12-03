import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  ListResponseMessageEndpointOutSchema,
  EmptyResponseSchema,
  ListResponseEndpointMessageOutSchema,
  ListResponseMessageAttemptOutSchema,
} from '../components'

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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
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
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(AppPortalAccessOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', AppPortalAccessInSchema),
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
          content: { 'application/json': { schema: resolver(ListResponseApplicationOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            OrderingSchema.nullable().meta({
              description: 'The sorting order of the returned items',
            }),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ApplicationOutSchema) } },
        },
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(ApplicationOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        get_if_exists: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
          })
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', ApplicationInSchema),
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
          content: { 'application/json': { schema: resolver(ApplicationOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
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
          content: { 'application/json': { schema: resolver(ApplicationOutSchema) } },
        },
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(ApplicationOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    validator('json', ApplicationInSchema),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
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
          content: { 'application/json': { schema: resolver(ApplicationOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator('json', ApplicationPatchSchema),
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
          content: { 'application/json': { schema: resolver(ListResponseEndpointOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            OrderingSchema.nullable().meta({
              description: 'The sorting order of the returned items',
            }),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(EndpointOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', EndpointInSchema),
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
          content: { 'application/json': { schema: resolver(EndpointOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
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
          content: { 'application/json': { schema: resolver(EndpointOutSchema) } },
        },
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(EndpointOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    validator('json', EndpointUpdateSchema),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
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
          content: { 'application/json': { schema: resolver(EndpointOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    validator('json', EndpointPatchSchema),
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
          content: { 'application/json': { schema: resolver(EndpointSecretOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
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
          content: { 'application/json': { schema: resolver(EndpointSecretOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', EndpointSecretRotateInSchema),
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
          content: { 'application/json': { schema: resolver(EndpointStatsSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(MessageOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', EventExampleInSchema),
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
          content: { 'application/json': { schema: resolver(RecoverOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', RecoverInSchema),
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
          content: { 'application/json': { schema: resolver(EndpointHeadersOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    validator('json', EndpointHeadersInSchema),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    validator('json', EndpointHeadersPatchInSchema),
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
          content: { 'application/json': { schema: resolver(ListResponseEventTypeOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['user.signup'],
          })
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            OrderingSchema.nullable().meta({
              description: 'The sorting order of the returned items',
            }),
          )
          .exactOptional(),
        include_archived: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true` archived (deleted but not expunged) items are included in the response',
          })
          .exactOptional(),
        with_content: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true` the full item (including the schema) is included in the response',
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(EventTypeOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', EventTypeInSchema),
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
          content: { 'application/json': { schema: resolver(EventTypeOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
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
          content: { 'application/json': { schema: resolver(EventTypeOutSchema) } },
        },
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(EventTypeOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    ),
    validator('json', EventTypeUpdateSchema),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        expunge: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(EventTypeOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        event_type_name: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(256)
          .meta({ examples: ['user.signup'] }),
      }),
    ),
    validator('json', EventTypePatchSchema),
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
          content: { 'application/json': { schema: resolver(ListResponseMessageOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .string()
                      .regex(/^[a-zA-Z0-9\-_.]+$/)
                      .max(256)
                      .meta({ examples: ['user.signup'] }),
                  )
                  .refine((val) => new Set(val).size === val.length),
              )
              .nullable()
              .meta({ description: 'Filter response based on the event type' }),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(MessageOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', MessageInSchema),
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
          content: { 'application/json': { schema: resolver(MessageOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
      }),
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
          content: { 'application/json': { schema: resolver(BulkExpungeContentsOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
      }),
    ),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', BulkExpungeContentsInSchema),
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
          content: { 'application/json': { schema: resolver(MessageAttemptOutSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
        attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      }),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
        attempt_id: z.string().meta({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
      }),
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
            'application/json': { schema: resolver(ListResponseMessageEndpointOutSchema) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(EmptyResponseSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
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
            'application/json': { schema: resolver(ListResponseEndpointMessageOutSchema) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
              )
              .nullable()
              .meta({ description: 'Filter response based on the delivery status' }),
          )
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` message payloads are included in the response' })
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .string()
                      .regex(/^[a-zA-Z0-9\-_.]+$/)
                      .max(256)
                      .meta({ examples: ['user.signup'] }),
                  )
                  .refine((val) => new Set(val).size === val.length),
              )
              .nullable()
              .meta({ description: 'Filter response based on the event type' }),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(ListResponseMessageAttemptOutSchema) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-ep-identifier'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
              )
              .nullable()
              .meta({ description: 'Filter response based on the delivery status' }),
          )
          .exactOptional(),
        status_code_class: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(0),
                  z.literal(100),
                  z.literal(200),
                  z.literal(300),
                  z.literal(400),
                  z.literal(500),
                ]),
              )
              .nullable()
              .meta({ description: 'Filter response based on the HTTP status code' }),
          )
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` attempt content is included in the response' })
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .string()
                      .regex(/^[a-zA-Z0-9\-_.]+$/)
                      .max(256)
                      .meta({ examples: ['user.signup'] }),
                  )
                  .refine((val) => new Set(val).size === val.length),
              )
              .nullable()
              .meta({ description: 'Filter response based on the event type' }),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(ListResponseMessageAttemptOutSchema) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '409': {
          description: 'Conflict',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
        '429': {
          description: 'Too Many Requests',
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        app_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-app-identifier'] }),
        msg_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .meta({ examples: ['unique-msg-identifier'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.uint64().min(0n))
          .meta({ description: 'Limit the number of returned items' })
          .exactOptional(),
        iterator: z
          .string()
          .nullable()
          .meta({
            description: 'The iterator returned from a prior invocation',
            examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
              )
              .nullable()
              .meta({ description: 'Filter response based on the delivery status' }),
          )
          .exactOptional(),
        status_code_class: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(0),
                  z.literal(100),
                  z.literal(200),
                  z.literal(300),
                  z.literal(400),
                  z.literal(500),
                ]),
              )
              .nullable()
              .meta({ description: 'Filter response based on the HTTP status code' }),
          )
          .exactOptional(),
        channel: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .max(128)
          .nullable()
          .meta({ description: 'Filter response based on the channel', examples: ['project_1337'] })
          .exactOptional(),
        endpoint_id: z
          .string()
          .regex(/^[a-zA-Z0-9\-_.]+$/)
          .min(1)
          .max(256)
          .nullable()
          .meta({
            description: 'Filter the attempts based on the attempted endpoint',
            examples: ['unique-ep-identifier'],
          })
          .exactOptional(),
        before: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created before a certain date' })
          .exactOptional(),
        after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Only include items created after a certain date' })
          .exactOptional(),
        with_content: z
          .stringbool()
          .default(true)
          .meta({ description: 'When `true` attempt content is included in the response' })
          .exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .string()
                      .regex(/^[a-zA-Z0-9\-_.]+$/)
                      .max(256)
                      .meta({ examples: ['user.signup'] }),
                  )
                  .refine((val) => new Set(val).size === val.length),
              )
              .nullable()
              .meta({ description: 'Filter response based on the event type' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
