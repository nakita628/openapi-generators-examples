import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/integrations/webhooks',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/webhooks',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'A name to assign to the webhook' }),
        url: z.string().meta({ description: 'The URL ZEIT will post to when events happen' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/webhooks/:id',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
