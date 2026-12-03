import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  MessageActionRequestSchema,
  SendReactionRequestSchema,
  TranslateMessageRequestSchema,
  UpdateMessagePartialRequestSchema,
  UpdateMessageRequestSchema,
} from '../components'

export const messagesHandler = new Hono()
  .get('/messages/:id', (c) => { throw new Error('Not implemented') })
  .put(
    '/messages/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateMessagePartialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/messages/:id', (c) => { throw new Error('Not implemented') })
  .post('/messages/:id/action', tbValidator('json', MessageActionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/:id/commit', (c) => { throw new Error('Not implemented') })
  .post('/messages/:id/reaction', tbValidator('json', SendReactionRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/messages/:id/reaction/:type', (c) => { throw new Error('Not implemented') })
  .get('/messages/:id/reactions', (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/:id/translate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TranslateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/messages/:parent_id/replies', (c) => { throw new Error('Not implemented') })
