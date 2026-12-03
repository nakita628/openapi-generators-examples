import { Hono } from 'hono'
import { postWebhookVerificationKeyGetHandler } from '../routes'

export const webhookVerificationKeyHandler = new Hono().post(
  '/webhook_verification_key/get',
  postWebhookVerificationKeyGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
