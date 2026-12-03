import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ConversationModelCreateSchemaSchema,
  ConversationModelUpdateSchemaSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .get('/conversations/models', (c) => { throw new Error('Not implemented') })
  .post(
    '/conversations/models',
    sValidator('json', Schema.toStandardSchemaV1(ConversationModelCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/models/:modelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/models/:modelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConversationModelUpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/models/:modelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
