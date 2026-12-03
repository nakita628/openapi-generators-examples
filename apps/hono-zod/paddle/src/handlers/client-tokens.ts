import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ClientTokensStatusQuerySchema,
  ClientTokenCreateSchema,
  ClientTokenUpdateSchema,
} from '../components'

export const clientTokensHandler = new Hono()
  .get(
    '/client-tokens',
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ClientTokensStatusQuerySchema),
          )
          .default(['active'])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/client-tokens', sValidator('json', ClientTokenCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/client-tokens/:client_token_id',
    sValidator('param', z.object({ client_token_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/client-tokens/:client_token_id',
    sValidator('param', z.object({ client_token_id: z.string() })),
    sValidator('json', ClientTokenUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
