import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TokensWebhooksSchema } from '../components'

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        webhooks: Type.Optional(Type.String()),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member/:field',
    tbValidator('param', Type.Object({ token: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tokens/:token/webhooks',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', TokensWebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/:token/webhooks',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', TokensWebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    tbValidator('param', Type.Object({ token: Type.String(), idWebhook: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    tbValidator('param', Type.Object({ token: Type.String(), idWebhook: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/:field',
    tbValidator('param', Type.Object({ token: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
