import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { WebhookVerificationKeyGetRequestSchema } from '../components'

export const webhookVerificationKeyHandler = new Hono().post(
  '/webhook_verification_key/get',
  sValidator('json', WebhookVerificationKeyGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
