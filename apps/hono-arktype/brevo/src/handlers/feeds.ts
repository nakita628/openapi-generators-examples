import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const feedsHandler = new Hono()
  .get(
    '/feeds',
    sValidator(
      'query',
      type({
        'search?': 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort?': "'asc' | 'desc'",
        'authType?': "'basic' | 'token' | 'noAuth'",
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds',
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the feed'),
        url: type('string.url').describe('URL of the external data source'),
        'authType?': type("'basic' | 'token' | 'noAuth'").describe(
          'Authentication type for accessing the feed',
        ),
        'username?': type('string').describe(
          "Username for basic authentication (required if authType is 'basic')",
        ),
        'password?': type('string').describe(
          "Password for basic authentication (required if authType is 'basic')",
        ),
        'token?': type('string').describe(
          "Token for token-based authentication (required if authType is 'token')",
        ),
        'maxRetries?': type('number.integer >= 1 & number.integer <= 5').describe(
          'Maximum number of retry attempts for failed requests',
        ),
        'cache?': type('boolean').describe('Whether to cache the feed response'),
        'headers?': type(
          type({
            name: type('string').describe('Header name'),
            value: type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom HTTP headers for the feed request'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/feeds/:uuid', sValidator('param', type({ uuid: 'string.uuid.v4' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/feeds/:uuid',
    sValidator('param', type({ uuid: 'string.uuid.v4' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the feed'),
        'url?': type('string.url').describe('URL of the external data source'),
        'authType?': type("'basic' | 'token' | 'noAuth'").describe(
          'Authentication type for accessing the feed',
        ),
        'username?': type('string').describe('Username for basic authentication'),
        'password?': type('string').describe('Password for basic authentication'),
        'token?': type('string').describe('Token for token-based authentication'),
        'headers?': type(
          type({
            name: type('string').describe('Header name'),
            value: type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom HTTP headers for the feed request'),
        'maxRetries?': type('number.integer >= 1 & number.integer <= 5').describe(
          'Maximum number of retry attempts for failed requests',
        ),
        'cache?': type('boolean').describe('Whether to cache the feed response'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/feeds/:uuid', sValidator('param', type({ uuid: 'string.uuid.v4' })), (c) => { throw new Error('Not implemented') })
