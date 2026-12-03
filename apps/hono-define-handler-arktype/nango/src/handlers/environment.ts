import { Hono } from 'hono'
import { postEnvironmentWebhookSigningKeyRotateHandler } from '../routes'

export const environmentHandler = new Hono().post(
  '/environment/webhook-signing-key/rotate',
  postEnvironmentWebhookSigningKeyRotateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
