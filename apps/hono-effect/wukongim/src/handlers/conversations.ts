import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ClearUnreadRequestSchema,
  SetUnreadRequestSchema,
  DeleteConversationRequestSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/clearUnread',
    sValidator('json', Schema.toStandardSchemaV1(ClearUnreadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/setUnread',
    sValidator('json', Schema.toStandardSchemaV1(SetUnreadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeleteConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/activate',
    sValidator('json', Schema.toStandardSchemaV1(DeleteConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
