import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AppPortalAccessInSchema,
  ApplicationInSchema,
  OrderingSchema,
  ApplicationPatchSchema,
  EndpointInSchema,
  EndpointUpdateSchema,
  EndpointPatchSchema,
  EndpointSecretRotateInSchema,
  EventExampleInSchema,
  RecoverInSchema,
  EndpointHeadersPatchInSchema,
  EndpointHeadersInSchema,
  EventTypeInSchema,
  EventTypeUpdateSchema,
  EventTypePatchSchema,
  MessageInSchema,
  BulkExpungeContentsInSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/v1/health/ping', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/api/v1/health/ping', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/health', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/api/v1/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/auth/logout',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app-portal-access/:app_id',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', AppPortalAccessInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app',
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/app/:app_id', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/app/:app_id',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
      }),
    ),
    sValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/app/:app_id', (c) => { throw new Error('Not implemented') })
  .patch('/api/v1/app/:app_id', sValidator('json', ApplicationPatchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/app/:app_id/endpoint',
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
      }),
    ),
    sValidator(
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', EndpointInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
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
    sValidator('json', EndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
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
    sValidator('json', EndpointPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret',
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
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', EndpointSecretRotateInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/send-example',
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
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', EventExampleInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/recover',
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
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', RecoverInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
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
    sValidator('json', EndpointHeadersInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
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
    sValidator('json', EndpointHeadersPatchInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type',
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', EventTypeInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/:event_type_name',
    sValidator(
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
    sValidator(
      'param',
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
      }),
    ),
    sValidator('json', EventTypeUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/event-type/:event_type_name',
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
    sValidator(
      'param',
      v.object({
        event_type_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_.]+$/), v.maxCodePoints(256)),
          v.metadata({ examples: ['user.signup'] }),
        ),
      }),
    ),
    sValidator('json', EventTypePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg',
    sValidator(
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
      }),
    ),
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', MessageInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id',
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
    sValidator(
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
          v.metadata({ examples: ['unique-app-identifier'] }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', BulkExpungeContentsInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id',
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
    sValidator(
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
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg',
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
