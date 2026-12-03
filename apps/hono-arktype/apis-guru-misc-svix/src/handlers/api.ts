import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'iterator?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 250'),
        'order?': OrderingSchema,
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/',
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
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', ApplicationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/endpoint/:endpoint_id/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
      }),
    ),
    sValidator(
      'query',
      type({
        'iterator?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 250'),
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
            .describe(
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
            ),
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
            .describe(
              'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
            ),
        ),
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
              ).array(),
            ),
          ).or('null'),
        ),
        'channel?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ).or('null'),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/msg/:msg_id/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The message's ID or eventID"),
      }),
    ),
    sValidator(
      'query',
      type({
        'endpoint_id?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        )
          .or('null')
          .describe("The endpoint's ID or UID"),
        'iterator?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 250'),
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
            .describe(
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
            ),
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
            .describe(
              'The different classes of HTTP status codes:\n- CodeNone = 0\n- Code1xx = 100\n- Code2xx = 200\n- Code3xx = 300\n- Code4xx = 400\n- Code5xx = 500',
            ),
        ),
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
              ).array(),
            ),
          ).or('null'),
        ),
        'channel?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ).or('null'),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'query',
      type({
        'iterator?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 250'),
        'order?': OrderingSchema,
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', EndpointInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    sValidator(
      'param',
      type({
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    sValidator(
      'param',
      type({
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', EndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    sValidator(
      'param',
      type({
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    sValidator(
      'param',
      type({
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', EndpointHeadersInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', EndpointHeadersPatchInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg/',
    sValidator(
      'param',
      type({
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'query',
      type({
        'iterator?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 250'),
        'channel?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ).or('null'),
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
            .describe(
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
            ),
        ),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/recover/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', RecoverInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/replay-missing/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', ReplayInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/',
    sValidator(
      'param',
      type({
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate/',
    sValidator(
      'param',
      type({
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', EndpointSecretRotateInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats/',
    sValidator(
      'param',
      type({
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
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
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/transformation/',
    sValidator(
      'param',
      type({
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/transformation/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', EndpointTransformationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'query',
      type({
        'iterator?': 'string | null',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/integration/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', IntegrationInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/',
    sValidator(
      'param',
      type({
        integ_id: 'string',
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/integration/:integ_id/',
    sValidator(
      'param',
      type({
        integ_id: 'string',
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', IntegrationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/integration/:integ_id/',
    sValidator(
      'param',
      type({
        integ_id: 'string',
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/key/',
    sValidator(
      'param',
      type({
        integ_id: 'string',
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/integration/:integ_id/key/rotate/',
    sValidator(
      'param',
      type({
        integ_id: 'string',
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'query',
      type({
        'iterator?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 250'),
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
              ).array(),
            ),
          ).or('null'),
        ),
        'channel?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ).or('null'),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'query',
      type({
        'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', MessageInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/',
    sValidator(
      'param',
      type({
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The message's ID or eventID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The message's ID or eventID"),
      }),
    ),
    sValidator(
      'query',
      type({
        'iterator?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 250'),
        'endpoint_id?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        )
          .or('null')
          .describe("The endpoint's ID or UID"),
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
              ).array(),
            ),
          ).or('null'),
        ),
        'channel?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ).or('null'),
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
            .describe(
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
            ),
        ),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/',
    sValidator(
      'param',
      type({
        attempt_id: 'string',
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The message's ID or eventID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content/',
    sValidator(
      'param',
      type({
        attempt_id: 'string',
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The message's ID or eventID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/content/',
    sValidator(
      'param',
      type({
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The message's ID or eventID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/',
    sValidator(
      'param',
      type({
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The message's ID or eventID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'query',
      type({
        'iterator?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 250'),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/attempt/',
    sValidator(
      'param',
      type({
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The message's ID or eventID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
      }),
    ),
    sValidator(
      'query',
      type({
        'iterator?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 250'),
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
              ).array(),
            ),
          ).or('null'),
        ),
        'channel?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ).or('null'),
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
            .describe(
              'The sending status of the message:\n- Success = 0\n- Pending = 1\n- Fail = 2\n- Sending = 3',
            ),
        ),
        'before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend/',
    sValidator(
      'param',
      type({
        endpoint_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The endpoint's ID or UID"),
        msg_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The message's ID or eventID"),
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app-portal-access/:app_id/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', AppPortalAccessInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app/:app_id/expire-all/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', ApplicationTokenExpireInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/dashboard-access/:app_id/',
    sValidator(
      'param',
      type({
        app_id: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The application's ID or UID"),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/logout/',
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/background-task/',
    sValidator(
      'query',
      type({
        'iterator?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 250'),
        'order?': OrderingSchema,
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/background-task/:task_id/',
    sValidator('param', type({ task_id: 'string' })),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/',
    sValidator(
      'query',
      type({
        'iterator?': type(
          type('string')
            .and(/^[a-zA-Z0-9\-_.]+$/)
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        ).or('null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 250'),
        'with_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/event-type/',
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', EventTypeInSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/:event_type_name/',
    sValidator(
      'param',
      type({
        event_type_name: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/event-type/:event_type_name/',
    sValidator(
      'param',
      type({
        event_type_name: type('string')
          .and(/^[a-zA-Z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    sValidator('json', EventTypeUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/event-type/:event_type_name/',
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
        'expunge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/health/',
    sValidator(
      'header',
      type({ 'idempotency-key?': type('string | null').describe("The request's idempotency key") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
