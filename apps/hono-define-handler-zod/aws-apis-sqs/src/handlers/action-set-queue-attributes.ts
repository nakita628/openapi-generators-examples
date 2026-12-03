import { Hono } from 'hono'
import { postActionSetQueueAttributesHandler } from '../routes'

export const actionSetQueueAttributesHandler = new Hono().post(
  '/#Action=SetQueueAttributes',
  postActionSetQueueAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
