import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FeedIdSchema } from '../components'

export const feedsHandler = new Hono()
  .get('/feeds', (c) => { throw new Error('Not implemented') })
  .post(
    '/feeds',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ minLength: 1, maxLength: 100 }),
        url: Type.String({ format: 'uri', maxLength: 2000 }),
        enabled: Type.Boolean(),
        importTags: Type.Optional(Type.Boolean({ default: false })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/feeds/:feedId', tbValidator('param', Type.Object({ feedId: FeedIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/feeds/:feedId', tbValidator('param', Type.Object({ feedId: FeedIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/feeds/:feedId',
    tbValidator('param', Type.Object({ feedId: FeedIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
        url: Type.Optional(Type.String({ format: 'uri', maxLength: 2000 })),
        enabled: Type.Optional(Type.Boolean()),
        importTags: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/:feedId/fetch',
    tbValidator('param', Type.Object({ feedId: FeedIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
