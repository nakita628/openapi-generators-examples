import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .get('/keys/:key', sValidator('param', z.object({ key: ApiKeyParamSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/keys/:key/configs',
    sValidator('param', z.object({ key: ApiKeyParamSchema })),
    sValidator('query', z.object({ user_token: UserTokenParamSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs',
    sValidator('param', z.object({ key: ApiKeyParamSchema })),
    sValidator('query', z.object({ user_token: UserTokenParamSchema.exactOptional() })),
    sValidator('json', ConfigNewParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/configs/:config',
    sValidator('param', z.object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs/:config',
    sValidator('param', z.object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    sValidator('query', z.object({ user_token: UserTokenParamSchema.exactOptional() })),
    sValidator('json', ConfigUpdateParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/configs/:config',
    sValidator('param', z.object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    sValidator('query', z.object({ user_token: UserTokenParamSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/details',
    sValidator('param', z.object({ key: ApiKeyParamSchema })),
    sValidator('query', z.object({ user_token: UserTokenParamSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees',
    sValidator('param', z.object({ key: ApiKeyParamSchema })),
    sValidator(
      'query',
      z.object({
        starting_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        user_token: UserTokenParamSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .meta({
            description:
              'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
            examples: [5],
          })
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/licensees',
    sValidator('param', z.object({ key: ApiKeyParamSchema })),
    sValidator('query', z.object({ user_token: UserTokenParamSchema.exactOptional() })),
    sValidator('json', LicenseeEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees/:licensee',
    sValidator('param', z.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    sValidator('query', z.object({ user_token: UserTokenParamSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/keys/:key/licensees/:licensee',
    sValidator('param', z.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    sValidator('query', z.object({ user_token: UserTokenParamSchema.exactOptional() })),
    sValidator('json', LicenseeEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/licensees/:licensee',
    sValidator('param', z.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    sValidator('query', z.object({ user_token: UserTokenParamSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/lookups',
    sValidator('param', z.object({ key: ApiKeyParamSchema })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
            examples: [1418556452651],
          })
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
            examples: [1418556477882],
          })
          .exactOptional(),
        licensee: LicenseeParamSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/usage',
    sValidator('param', z.object({ key: ApiKeyParamSchema })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
            examples: [1418556452651],
          })
          .exactOptional(),
        end: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
            examples: [1418556477882],
          })
          .exactOptional(),
        tags: TagsParamSchema.exactOptional(),
        licensee: LicenseeParamSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
