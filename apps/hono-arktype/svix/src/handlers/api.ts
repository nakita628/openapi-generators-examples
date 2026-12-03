import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app-portal-access/:app_id',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', AppPortalAccessInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Limit the number of returned items'),
        'iterator?': type('string | null').describe(
          'The iterator returned from a prior invocation',
        ),
        'order?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(OrderingSchema).or('null').describe('The sorting order of the returned items'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app',
    sValidator(
      'query',
      type({
        'get_if_exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
          ),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/app/:app_id', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/app/:app_id',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Limit the number of returned items'),
        'iterator?': type('string | null').describe(
          'The iterator returned from a prior invocation',
        ),
        'order?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(OrderingSchema).or('null').describe('The sorting order of the returned items'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', EndpointInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', EndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', EndpointPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', EndpointSecretRotateInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'since?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'until?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/send-example',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', EventExampleInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/recover',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', RecoverInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', EndpointHeadersInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', EndpointHeadersPatchInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Limit the number of returned items'),
        'iterator?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        )
          .or('null')
          .describe('The iterator returned from a prior invocation'),
        'order?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(OrderingSchema).or('null').describe('The sorting order of the returned items'),
        ),
        'include_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When `true` archived (deleted but not expunged) items are included in the response',
          ),
        'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('When `true` the full item (including the schema) is included in the response'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/event-type',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', EventTypeInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      type({
        event_type_name: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      type({
        event_type_name: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', EventTypeUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      type({
        event_type_name: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'expunge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      type({
        event_type_name: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', EventTypePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Limit the number of returned items'),
        'iterator?': type('string | null').describe(
          'The iterator returned from a prior invocation',
        ),
        'channel?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Filter response based on the channel'),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only include items created before a certain date'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only include items created after a certain date'),
        'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('When `true` message payloads are included in the response'),
        'event_types?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .and(/^[a-zA-Z0-9\-_.]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                  ),
              )
                .array()
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            ),
          )
            .or('null')
            .describe('Filter response based on the event type'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('When `true` message payloads are included in the response'),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', MessageInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('When `true` message payloads are included in the response'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/content',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/bulk-expunge',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', BulkExpungeContentsInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        attempt_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        attempt_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Limit the number of returned items'),
        'iterator?': type('string | null').describe(
          'The iterator returned from a prior invocation',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Limit the number of returned items'),
        'iterator?': type('string | null').describe(
          'The iterator returned from a prior invocation',
        ),
        'channel?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Filter response based on the channel'),
        'status?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 1 | 2 | 3'),
          )
            .or('null')
            .describe('Filter response based on the delivery status'),
        ),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only include items created before a certain date'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only include items created after a certain date'),
        'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('When `true` message payloads are included in the response'),
        'event_types?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .and(/^[a-zA-Z0-9\-_.]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                  ),
              )
                .array()
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            ),
          )
            .or('null')
            .describe('Filter response based on the event type'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/endpoint/:endpoint_id',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Limit the number of returned items'),
        'iterator?': type('string | null').describe(
          'The iterator returned from a prior invocation',
        ),
        'status?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 1 | 2 | 3'),
          )
            .or('null')
            .describe('Filter response based on the delivery status'),
        ),
        'status_code_class?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 100 | 200 | 300 | 400 | 500'),
          )
            .or('null')
            .describe('Filter response based on the HTTP status code'),
        ),
        'channel?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Filter response based on the channel'),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only include items created before a certain date'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only include items created after a certain date'),
        'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('When `true` attempt content is included in the response'),
        'event_types?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .and(/^[a-zA-Z0-9\-_.]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                  ),
              )
                .array()
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            ),
          )
            .or('null')
            .describe('Filter response based on the event type'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/msg/:msg_id',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Limit the number of returned items'),
        'iterator?': type('string | null').describe(
          'The iterator returned from a prior invocation',
        ),
        'status?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 1 | 2 | 3'),
          )
            .or('null')
            .describe('Filter response based on the delivery status'),
        ),
        'status_code_class?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 100 | 200 | 300 | 400 | 500'),
          )
            .or('null')
            .describe('Filter response based on the HTTP status code'),
        ),
        'channel?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Filter response based on the channel'),
        'endpoint_id?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        )
          .or('null')
          .describe('Filter the attempts based on the attempted endpoint'),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only include items created before a certain date'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Only include items created after a certain date'),
        'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('When `true` attempt content is included in the response'),
        'event_types?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .and(/^[a-zA-Z0-9\-_.]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                  ),
              )
                .array()
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            ),
          )
            .or('null')
            .describe('Filter response based on the event type'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
