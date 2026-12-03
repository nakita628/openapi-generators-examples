import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { WebhookVerificationKeyGetRequestSchema } from '../components'

export const webhookVerificationKeyHandler = new Hono().post(
  '/webhook_verification_key/get',
  sValidator('json', Schema.toStandardSchemaV1(WebhookVerificationKeyGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
