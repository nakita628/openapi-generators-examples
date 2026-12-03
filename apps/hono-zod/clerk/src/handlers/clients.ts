import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const clientsHandler = new Hono()
  .get(
    '/clients',
    sValidator(
      'query',
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clients/verify',
    sValidator(
      'json',
      z.strictObject({
        token: z.string().meta({ description: 'A JWT that represents the active client.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/clients/:client_id', sValidator('param', z.object({ client_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/clients/:client_id/revoke',
    sValidator('param', z.object({ client_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
