import { Hono } from 'hono'
import { getRecipientsHandler } from '../routes'

export const recipientsHandler = new Hono().get(
  '/recipients',
  getRecipientsHandler(async (c) => { throw new Error('Not implemented') }),
)
