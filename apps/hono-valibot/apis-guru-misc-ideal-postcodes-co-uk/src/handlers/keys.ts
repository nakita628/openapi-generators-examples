import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .get('/keys/:key', sValidator('param', v.object({ key: ApiKeyParamSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/keys/:key/configs',
    sValidator('param', v.object({ key: ApiKeyParamSchema })),
    sValidator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs',
    sValidator('param', v.object({ key: ApiKeyParamSchema })),
    sValidator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    sValidator('json', ConfigNewParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/configs/:config',
    sValidator('param', v.object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs/:config',
    sValidator('param', v.object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    sValidator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    sValidator('json', ConfigUpdateParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/configs/:config',
    sValidator('param', v.object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    sValidator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/details',
    sValidator('param', v.object({ key: ApiKeyParamSchema })),
    sValidator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees',
    sValidator('param', v.object({ key: ApiKeyParamSchema })),
    sValidator(
      'query',
      v.object({
        starting_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        user_token: v.optional(UserTokenParamSchema),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.description(
            'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
          ),
          v.metadata({ examples: [5], default: 10 }),
        ),
        query: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/licensees',
    sValidator('param', v.object({ key: ApiKeyParamSchema })),
    sValidator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    sValidator('json', LicenseeEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees/:licensee',
    sValidator('param', v.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    sValidator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/keys/:key/licensees/:licensee',
    sValidator('param', v.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    sValidator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    sValidator('json', LicenseeEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/licensees/:licensee',
    sValidator('param', v.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    sValidator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/lookups',
    sValidator('param', v.object({ key: ApiKeyParamSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
            ),
            v.metadata({ examples: [1418556452651] }),
          ),
          end: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
            ),
            v.metadata({ examples: [1418556477882] }),
          ),
          licensee: LicenseeParamSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/usage',
    sValidator('param', v.object({ key: ApiKeyParamSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
            ),
            v.metadata({ examples: [1418556452651] }),
          ),
          end: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
            ),
            v.metadata({ examples: [1418556477882] }),
          ),
          tags: TagsParamSchema,
          licensee: LicenseeParamSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
