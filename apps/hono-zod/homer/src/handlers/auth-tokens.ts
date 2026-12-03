import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AuthTokenCreateSchema, AuthTokenUpdateSchema } from '../components'

export const authTokensHandler = new Hono()
  .get(
    '/auth-tokens',
    sValidator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[active]': z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth-tokens', sValidator('json', AuthTokenCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth-tokens/:tokenId', sValidator('param', z.object({ tokenId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/auth-tokens/:tokenId',
    sValidator('param', z.object({ tokenId: z.string() })),
    sValidator('json', AuthTokenUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth-tokens/:tokenId',
    sValidator('param', z.object({ tokenId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
