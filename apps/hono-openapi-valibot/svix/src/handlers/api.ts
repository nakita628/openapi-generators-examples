import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
          iterator: v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
          order: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(OrderingSchema),
            ),
            v.description('The sorting order of the returned items'),
          ),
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
      v.object({
        get_if_exists: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
          iterator: v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
          order: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(OrderingSchema),
            ),
            v.description('The sorting order of the returned items'),
          ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['user.signup'] }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(OrderingSchema),
            ),
            v.description('The sorting order of the returned items'),
          ),
        ),
        include_archived: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'When `true` archived (deleted but not expunged) items are included in the response',
          ),
        ),
        with_content: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'When `true` the full item (including the schema) is included in the response',
          ),
        ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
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
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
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
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        expunge: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
          ),
        ),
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
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.description('Filter response based on the channel'),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created before a certain date'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created after a certain date'),
          ),
        ),
        with_content: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('When `true` message payloads are included in the response'),
        ),
        event_types: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                      v.metadata({ examples: ['user.signup'] }),
                    ),
                  ),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            ),
            v.description('Filter response based on the event type'),
          ),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        with_content: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('When `true` message payloads are included in the response'),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        with_content: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('When `true` message payloads are included in the response'),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
        attempt_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
        attempt_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
          iterator: v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.description('Filter response based on the channel'),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
                  v.transform((input) => Number(input)),
                  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
                ),
              ),
            ),
            v.description('Filter response based on the delivery status'),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created before a certain date'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created after a certain date'),
          ),
        ),
        with_content: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('When `true` message payloads are included in the response'),
        ),
        event_types: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                      v.metadata({ examples: ['user.signup'] }),
                    ),
                  ),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            ),
            v.description('Filter response based on the event type'),
          ),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-ep-identifier'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
                  v.transform((input) => Number(input)),
                  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
                ),
              ),
            ),
            v.description('Filter response based on the delivery status'),
          ),
        ),
        status_code_class: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', enum: [0, 100, 200, 300, 400, 500] }),
                  v.transform((input) => Number(input)),
                  v.union([
                    v.literal(0),
                    v.literal(100),
                    v.literal(200),
                    v.literal(300),
                    v.literal(400),
                    v.literal(500),
                  ]),
                ),
              ),
            ),
            v.description('Filter response based on the HTTP status code'),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.description('Filter response based on the channel'),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created before a certain date'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created after a certain date'),
          ),
        ),
        with_content: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('When `true` attempt content is included in the response'),
        ),
        event_types: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                      v.metadata({ examples: ['user.signup'] }),
                    ),
                  ),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            ),
            v.description('Filter response based on the event type'),
          ),
        ),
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
      v.object({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.metadata({ examples: ['unique-msg-identifier'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
            v.description('Limit the number of returned items'),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The iterator returned from a prior invocation'),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
                  v.transform((input) => Number(input)),
                  v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
                ),
              ),
            ),
            v.description('Filter response based on the delivery status'),
          ),
        ),
        status_code_class: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', enum: [0, 100, 200, 300, 400, 500] }),
                  v.transform((input) => Number(input)),
                  v.union([
                    v.literal(0),
                    v.literal(100),
                    v.literal(200),
                    v.literal(300),
                    v.literal(400),
                    v.literal(500),
                  ]),
                ),
              ),
            ),
            v.description('Filter response based on the HTTP status code'),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.description('Filter response based on the channel'),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        endpoint_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[a-zA-Z0-9\-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
            ),
            v.description('Filter the attempts based on the attempted endpoint'),
            v.metadata({ examples: ['unique-ep-identifier'] }),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created before a certain date'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Only include items created after a certain date'),
          ),
        ),
        with_content: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('When `true` attempt content is included in the response'),
        ),
        event_types: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
                      v.metadata({ examples: ['user.signup'] }),
                    ),
                  ),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            ),
            v.description('Filter response based on the event type'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
