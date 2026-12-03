import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DestinationHTTPMethodSchema, DestinationAuthMethodConfigSchema } from '../components'

export const destinationsHandler = new Hono()
  .get(
    '/destinations',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by destination IDs'),
        'name?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .and(/^[A-z0-9-_]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                ),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .and(/^[A-z0-9-_]+$/)
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                    ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('The destination name'),
        'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Include disabled resources in the response'),
        'disabled_at?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Date the destination was disabled'),
        'url?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string.url'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string.url[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('HTTP endpoint of the destination'),
        'cli_path?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
              type({
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Path for the CLI destination'),
        'order_by?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'created_at'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type("'created_at'[]").and(type('unknown[] == 2')),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Sort key(s)'),
        'dir?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'asc' | 'desc'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Sort direction(s)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 255')
          .describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/destinations',
    sValidator(
      'json',
      type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('Name for the destination'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the destination'),
        'url?': type('string.url | null').describe('Endpoint of the destination'),
        'cli_path?': type('string | null').describe('Path for the CLI destination'),
        'rate_limit?': type('number.integer | null').describe(
          'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
        ),
        'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
          'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
        ),
        'http_method?': DestinationHTTPMethodSchema,
        'auth_method?': DestinationAuthMethodConfigSchema,
        'path_forwarding_disabled?': 'boolean',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/destinations',
    sValidator(
      'json',
      type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('Name for the destination'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the destination'),
        'url?': type('string.url | null').describe('Endpoint of the destination'),
        'cli_path?': type('string | null').describe('Path for the CLI destination'),
        'rate_limit?': type('number.integer | null').describe(
          'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
        ),
        'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
          'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
        ),
        'http_method?': DestinationHTTPMethodSchema,
        'auth_method?': DestinationAuthMethodConfigSchema,
        'path_forwarding_disabled?': 'boolean',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/destinations/:id',
    sValidator('param', type({ id: type('string').describe('Destination ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/destinations/:id',
    sValidator('param', type({ id: type('string').describe('Destination ID') })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('Name for the destination'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the destination'),
        'url?': type('string.url | null').describe('Endpoint of the destination'),
        'cli_path?': type('string | null').describe('Path for the CLI destination'),
        'rate_limit?': type('number.integer | null').describe(
          'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
        ),
        'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
          'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
        ),
        'http_method?': DestinationHTTPMethodSchema,
        'auth_method?': DestinationAuthMethodConfigSchema,
        'path_forwarding_disabled?': 'boolean',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/destinations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/destinations/:id/disable',
    sValidator('param', type({ id: type('string').describe('Destination ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/destinations/:id/archive',
    sValidator('param', type({ id: type('string').describe('Destination ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/destinations/:id/enable',
    sValidator('param', type({ id: type('string').describe('Destination ID') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/destinations/:id/unarchive',
    sValidator('param', type({ id: type('string').describe('Destination ID') })),
    (c) => { throw new Error('Not implemented') },
  )
