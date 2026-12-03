import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { WebhookVerificationKeyGetRequestSchema } from '../components'

export const webhookVerificationKeyHandler = new Hono().post(
  '/webhook_verification_key/get',
  tbValidator('json', WebhookVerificationKeyGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
