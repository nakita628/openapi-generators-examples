import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/integrations/webhooks',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/webhooks',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'A name to assign to the webhook' }),
        url: Type.String({ description: 'The URL ZEIT will post to when events happen' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/webhooks/:id',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
