import { Hono } from 'hono'
import { postZulipOutgoingWebhookHandler } from '../routes'

export const zulipOutgoingWebhookHandler = new Hono().post(
  '/zulip-outgoing-webhook',
  postZulipOutgoingWebhookHandler(async (c) => { throw new Error('Not implemented') }),
)
