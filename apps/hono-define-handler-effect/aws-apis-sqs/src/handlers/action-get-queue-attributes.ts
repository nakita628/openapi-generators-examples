import { Hono } from 'hono'
import { postActionGetQueueAttributesHandler } from '../routes'

export const actionGetQueueAttributesHandler = new Hono().post(
  '/#Action=GetQueueAttributes',
  postActionGetQueueAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
