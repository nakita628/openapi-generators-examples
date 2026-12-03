import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AuthTokenCreateSchema, AuthTokenUpdateSchema } from '../components'

export const authTokensHandler = new Hono()
  .get(
    '/auth-tokens',
    sValidator(
      'query',
      v.partial(
        v.object({
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[name]': v.string(),
          'filter[active]': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth-tokens', sValidator('json', AuthTokenCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth-tokens/:tokenId', sValidator('param', v.object({ tokenId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/auth-tokens/:tokenId',
    sValidator('param', v.object({ tokenId: v.string() })),
    sValidator('json', AuthTokenUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth-tokens/:tokenId',
    sValidator('param', v.object({ tokenId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
