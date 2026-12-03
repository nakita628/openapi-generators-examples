import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateMessagePartialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/messages/:id', (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/:id/action',
    sValidator('json', Schema.toStandardSchemaV1(MessageActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/messages/:id/commit', (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/:id/reaction',
    sValidator('json', Schema.toStandardSchemaV1(SendReactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/messages/:id/reaction/:type', (c) => { throw new Error('Not implemented') })
  .get('/messages/:id/reactions', (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/:id/translate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TranslateMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/messages/:parent_id/replies', (c) => { throw new Error('Not implemented') })
