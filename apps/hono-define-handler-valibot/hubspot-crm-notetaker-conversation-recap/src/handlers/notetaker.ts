import { Hono } from 'hono'
import { getNotetaker202609ConversationRecapObjectTypeIdObjectIdHandler } from '../routes'

export const notetakerHandler = new Hono().get(
  '/notetaker/2026-09/conversation/recap/:objectTypeId/:objectId',
  getNotetaker202609ConversationRecapObjectTypeIdObjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
