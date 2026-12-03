import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ConversationModelCreateSchemaSchema,
  ConversationModelUpdateSchemaSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .get('/conversations/models', (c) => { throw new Error('Not implemented') })
  .post(
    '/conversations/models',
    tbValidator('json', ConversationModelCreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/models/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/models/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    tbValidator('json', ConversationModelUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/models/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
