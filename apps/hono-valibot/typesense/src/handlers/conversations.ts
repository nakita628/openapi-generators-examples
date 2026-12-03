import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ConversationModelCreateSchemaSchema,
  ConversationModelUpdateSchemaSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .get('/conversations/models', (c) => { throw new Error('Not implemented') })
  .post('/conversations/models', sValidator('json', ConversationModelCreateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/conversations/models/:modelId',
    sValidator('param', v.object({ modelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/models/:modelId',
    sValidator('param', v.object({ modelId: v.string() })),
    sValidator('json', ConversationModelUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/models/:modelId',
    sValidator('param', v.object({ modelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
