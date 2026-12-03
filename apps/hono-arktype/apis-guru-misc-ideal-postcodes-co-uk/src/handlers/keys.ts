import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ApiKeyParamSchema,
  ConfigNewParamSchema,
  ConfigParamSchema,
  ConfigUpdateParamSchema,
  LicenseeEditableSchema,
  LicenseeParamSchema,
  TagsParamSchema,
  UserTokenParamSchema,
} from '../components'

export const keysHandler = new Hono()
  .get('/keys/:key', sValidator('param', type({ key: ApiKeyParamSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/keys/:key/configs',
    sValidator('param', type({ key: ApiKeyParamSchema })),
    sValidator('query', type({ 'user_token?': UserTokenParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs',
    sValidator('param', type({ key: ApiKeyParamSchema })),
    sValidator('query', type({ 'user_token?': UserTokenParamSchema })),
    sValidator('json', ConfigNewParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/configs/:config',
    sValidator('param', type({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs/:config',
    sValidator('param', type({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    sValidator('query', type({ 'user_token?': UserTokenParamSchema })),
    sValidator('json', ConfigUpdateParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/configs/:config',
    sValidator('param', type({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    sValidator('query', type({ 'user_token?': UserTokenParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/details',
    sValidator('param', type({ key: ApiKeyParamSchema })),
    sValidator('query', type({ 'user_token?': UserTokenParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees',
    sValidator('param', type({ key: ApiKeyParamSchema })),
    sValidator(
      'query',
      type({
        'starting_after?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'user_token?': UserTokenParamSchema,
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          )
          .describe(
            'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
          ),
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/licensees',
    sValidator('param', type({ key: ApiKeyParamSchema })),
    sValidator('query', type({ 'user_token?': UserTokenParamSchema })),
    sValidator('json', LicenseeEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees/:licensee',
    sValidator('param', type({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    sValidator('query', type({ 'user_token?': UserTokenParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/keys/:key/licensees/:licensee',
    sValidator('param', type({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    sValidator('query', type({ 'user_token?': UserTokenParamSchema })),
    sValidator('json', LicenseeEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/licensees/:licensee',
    sValidator('param', type({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    sValidator('query', type({ 'user_token?': UserTokenParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/lookups',
    sValidator('param', type({ key: ApiKeyParamSchema })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
          ),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
          ),
        'licensee?': LicenseeParamSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/usage',
    sValidator('param', type({ key: ApiKeyParamSchema })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
          ),
        'end?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
          ),
        'tags?': TagsParamSchema,
        'licensee?': LicenseeParamSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
