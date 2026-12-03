import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ClientPutRequestSchema } from '../components'

export const clientsHandler = new Hono()
  .get('/clients/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/clients/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ClientPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/clients/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/clients/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ClientPutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/clients/:id/verify', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/clients/:id/unverify', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/clients',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        firezone_id: z.string().exactOptional(),
        actor_id: z.uuid().exactOptional(),
        online: z.stringbool().exactOptional(),
        last_seen_before: z.iso.datetime({ offset: true }).exactOptional(),
        last_seen_after: z.iso.datetime({ offset: true }).exactOptional(),
        client_type: z.enum(['headless', 'gui', 'apple', 'android']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
