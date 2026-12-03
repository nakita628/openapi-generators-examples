import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AppPortalAccessInSchema,
  ApplicationInSchema,
  ApplicationTokenExpireInSchema,
  EndpointHeadersInSchema,
  EndpointHeadersPatchInSchema,
  EndpointInSchema,
  EndpointSecretRotateInSchema,
  EndpointTransformationInSchema,
  EndpointUpdateSchema,
  EventTypeInSchema,
  EventTypeUpdateSchema,
  IntegrationInSchema,
  IntegrationUpdateSchema,
  MessageInSchema,
  OrderingSchema,
  RecoverInSchema,
  ReplayInSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/app/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', EndpointInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', EndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', EndpointHeadersInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    sValidator(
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
    sValidator(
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
    sValidator('json', EndpointHeadersPatchInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', RecoverInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/replay-missing/',
    sValidator(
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
    sValidator(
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
    sValidator('json', ReplayInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', EndpointSecretRotateInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', EndpointTransformationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', IntegrationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', IntegrationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/integration/:integ_id/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', MessageInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', AppPortalAccessInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app/:app_id/expire-all/',
    sValidator(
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
    sValidator(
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
    sValidator('json', ApplicationTokenExpireInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/dashboard-access/:app_id/',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      v.object({
        task_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['qtask_1srOrx2ZWZBpBUvZwXKQmoEYga2'] }),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', EventTypeInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/:event_type_name/',
    sValidator(
      'param',
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
      }),
    ),
    sValidator(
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
    sValidator('json', EventTypeUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/event-type/:event_type_name/',
    sValidator(
      'param',
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
