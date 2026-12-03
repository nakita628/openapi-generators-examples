import { Hono } from 'hono'
import { postGetWebhookInfoHandler } from '../routes'

export const getWebhookInfoHandler = new Hono().post(
  '/getWebhookInfo',
  postGetWebhookInfoHandler(async (c) => { throw new Error('Not implemented') }),
)
