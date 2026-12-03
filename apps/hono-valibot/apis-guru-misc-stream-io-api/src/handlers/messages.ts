import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateMessagePartialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/messages/:id', (c) => { throw new Error('Not implemented') })
  .post('/messages/:id/action', sValidator('json', MessageActionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/:id/commit', (c) => { throw new Error('Not implemented') })
  .post('/messages/:id/reaction', sValidator('json', SendReactionRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/messages/:id/reaction/:type', (c) => { throw new Error('Not implemented') })
  .get('/messages/:id/reactions', (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/:id/translate',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', TranslateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/messages/:parent_id/replies', (c) => { throw new Error('Not implemented') })
