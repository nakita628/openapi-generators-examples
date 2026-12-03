import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  OrderingSchema,
  RecoverInSchema,
  RecoverOutSchema,
  ReplayInSchema,
  ReplayOutSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/app/',
    describeRoute({
      description: "List of all the organization's applications.",
      operationId: 'list_applications_api_v1_app__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListResponseApplicationOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Applications',
      tags: ['Application'],
    }),
    validator(
      'query',
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(250),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        order: v.optional(OrderingSchema, 'descending'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(ApplicationOutSchema) } },
          description: 'OK',
        },
        '201': {
          content: { 'application/json': { schema: resolver(ApplicationOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Create Application',
      tags: ['Application'],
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
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/',
    describeRoute({
      description: 'Get an application.',
      operationId: 'get_application_api_v1_app__app_id___get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Application',
      tags: ['Application'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(ApplicationOutSchema) } },
          description: 'Successful Response',
        },
        '201': {
          content: { 'application/json': { schema: resolver(ApplicationOutSchema) } },
          description: 'Created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update Application',
      tags: ['Application'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', ApplicationInSchema),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete Application',
      tags: ['Application'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
            'application/json': { schema: resolver(ListResponseMessageAttemptOutSchema) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempts By Endpoint',
      tags: ['Message Attempt'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(250),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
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
            v.description(
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
            ),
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
            v.description(
              'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
            ),
          ),
        ),
        event_types: v.optional(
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
              ),
            ),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
            'application/json': { schema: resolver(ListResponseMessageAttemptOutSchema) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempts By Msg',
      tags: ['Message Attempt'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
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
            v.description("The endpoint's ID or UID"),
            v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(250),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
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
            v.description(
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
            ),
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
            v.description(
              'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
            ),
          ),
        ),
        event_types: v.optional(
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
              ),
            ),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(ListResponseEndpointOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Endpoints',
      tags: ['Endpoint'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(250),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        order: v.optional(OrderingSchema, 'descending'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(EndpointOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Create Endpoint',
      tags: ['Endpoint'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', EndpointInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    describeRoute({
      description: 'Get an application.',
      operationId: 'get_endpoint_api_v1_app__app_id__endpoint__endpoint_id___get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Endpoint',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(EndpointOutSchema) } },
          description: 'Successful Response',
        },
        '201': {
          content: { 'application/json': { schema: resolver(EndpointOutSchema) } },
          description: 'Created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update Endpoint',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', EndpointUpdateSchema),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete Endpoint',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(EndpointHeadersOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Endpoint Headers',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update Endpoint Headers',
      tags: ['Endpoint'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', EndpointHeadersInSchema),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Patch Endpoint Headers',
      tags: ['Endpoint'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', EndpointHeadersPatchInSchema),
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
            'application/json': { schema: resolver(ListResponseEndpointMessageOutSchema) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempted Messages',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(250),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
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
            v.description(
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
            ),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(RecoverOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Recover Failed Webhooks',
      tags: ['Endpoint'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', RecoverInSchema),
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
          content: { 'application/json': { schema: resolver(ReplayOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Replay Missing Webhooks',
      tags: ['Endpoint'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', ReplayInSchema),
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
          content: { 'application/json': { schema: resolver(EndpointSecretOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Endpoint Secret',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Rotate Endpoint Secret',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', EndpointSecretRotateInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats/',
    describeRoute({
      description: 'Get basic statistics for the endpoint.',
      operationId: 'get_endpoint_stats_api_v1_app__app_id__endpoint__endpoint_id__stats__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointStatsSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Endpoint Stats',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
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
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(EndpointTransformationOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Endpoint Transformation',
      tags: ['Endpoint'],
    }),
    validator(
      'param',
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Set Endpoint Transformation',
      tags: ['Endpoint'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', EndpointTransformationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/',
    describeRoute({
      description: "List the application's integrations.",
      operationId: 'list_integrations_api_v1_app__app_id__integration__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListResponseIntegrationOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Integrations',
      tags: ['Integration'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(IntegrationOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Create Integration',
      tags: ['Integration'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', IntegrationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/',
    describeRoute({
      description: 'Get an integration.',
      operationId: 'get_integration_api_v1_app__app_id__integration__integ_id___get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IntegrationOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Integration',
      tags: ['Integration'],
    }),
    validator(
      'param',
      v.object({
        integ_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(IntegrationOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update Integration',
      tags: ['Integration'],
    }),
    validator(
      'param',
      v.object({
        integ_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', IntegrationUpdateSchema),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete Integration',
      tags: ['Integration'],
    }),
    validator(
      'param',
      v.object({
        integ_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(IntegrationKeyOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Integration Key',
      tags: ['Integration'],
    }),
    validator(
      'param',
      v.object({
        integ_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(IntegrationKeyOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Rotate Integration Key',
      tags: ['Integration'],
    }),
    validator(
      'param',
      v.object({
        integ_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['integ_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(ListResponseMessageOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Messages',
      tags: ['Message'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(250),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        event_types: v.optional(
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
              ),
            ),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
            v.metadata({ examples: ['project_1337'] }),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(MessageOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '413': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Request Entity Too Large',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Create Message',
      tags: ['Message'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        with_content: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', MessageInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/',
    describeRoute({
      description: 'Get a message by its ID or eventID.',
      operationId: 'get_message_api_v1_app__app_id__msg__msg_id___get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MessageOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Message',
      tags: ['Message'],
    }),
    validator(
      'param',
      v.object({
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
            'application/json': { schema: resolver(ListResponseMessageAttemptOutSchema) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempts',
      tags: ['Message Attempt'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(250),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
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
            v.description("The endpoint's ID or UID"),
            v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        event_types: v.optional(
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
              ),
            ),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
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
            v.description(
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
            ),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(MessageAttemptOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Attempt',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      v.object({
        attempt_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete attempt response body',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      v.object({
        attempt_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete message payload',
      tags: ['Message'],
    }),
    validator(
      'param',
      v.object({
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
            'application/json': { schema: resolver(ListResponseMessageEndpointOutSchema) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempted Destinations',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      v.object({
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['msgep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(250),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
            'application/json': { schema: resolver(ListResponseMessageAttemptEndpointOutSchema) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Attempts For Endpoint',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      v.object({
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(250),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        event_types: v.optional(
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
              ),
            ),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(128))),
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
            v.description(
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
            ),
          ),
        ),
        before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Resend Webhook',
      tags: ['Message Attempt'],
    }),
    validator(
      'param',
      v.object({
        endpoint_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The endpoint's ID or UID"),
          v.metadata({ examples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        msg_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The message's ID or eventID"),
          v.metadata({ examples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_.]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(AppPortalAccessOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Consumer App Portal Access',
      tags: ['Authentication'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', AppPortalAccessInSchema),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Expire All',
      tags: ['Authentication'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', ApplicationTokenExpireInSchema),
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
          content: { 'application/json': { schema: resolver(DashboardAccessOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Dashboard Access',
      tags: ['Authentication'],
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
          v.description("The application's ID or UID"),
          v.metadata({ examples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Logout',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
            'application/json': { schema: resolver(ListResponseBackgroundTaskOutSchema) },
          },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      summary: 'List Background Tasks',
      tags: ['Background Tasks'],
    }),
    validator(
      'query',
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(250),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        order: v.optional(OrderingSchema, 'descending'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(BackgroundTaskOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      summary: 'Get Background Task',
      tags: ['Background Tasks'],
    }),
    validator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(ListResponseEventTypeOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'List Event Types',
      tags: ['Event Type'],
    }),
    validator(
      'query',
      v.object({
        iterator: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256))),
            v.metadata({ examples: ['user.signup'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(250),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        with_content: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        include_archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(EventTypeOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Create Event Type',
      tags: ['Event Type'],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', EventTypeInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/:event_type_name/',
    describeRoute({
      description: 'Get an event type.',
      operationId: 'get_event_type_api_v1_event_type__event_type_name___get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTypeOutSchema) } },
          description: 'Successful Response',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get Event Type',
      tags: ['Event Type'],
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
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(EventTypeOutSchema) } },
          description: 'Successful Response',
        },
        '201': {
          content: { 'application/json': { schema: resolver(EventTypeOutSchema) } },
          description: 'Created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update Event Type',
      tags: ['Event Type'],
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
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    validator('json', EventTypeUpdateSchema),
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
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
        '429': {
          content: { 'application/json': { schema: resolver(HttpErrorOutSchema) } },
          description: 'Too Many Requests',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Archive Event Type',
      tags: ['Event Type'],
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
        expunge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Health',
      tags: ['Health'],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.string()),
            v.description("The request's idempotency key"),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
