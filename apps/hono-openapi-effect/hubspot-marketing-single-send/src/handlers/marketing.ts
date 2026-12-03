import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EmailSendStatusViewSchema,
  PublicSingleSendRequestEggSchema,
  ErrorResponse,
} from '../components'

export const marketingHandler = new Hono().post(
  '/marketing/email-campaigns/2026-09/single-send',
  describeRoute({
    tags: ['Advanced'],
    summary: 'Send an email',
    description: 'Send a template email to a specific recipient.',
    operationId:
      'post-/marketing/email-campaigns/2026-09/single-send_/marketing/v4/email/single-send',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EmailSendStatusViewSchema)),
            example: null,
          },
        },
      },
      default: ErrorResponse,
    },
    security: [{ oauth2: ['transactional-email'] }, { oauth2: ['marketing-email'] }],
  }),
  validator('json', Schema.toStandardSchemaV1(PublicSingleSendRequestEggSchema)),
  (c) => { throw new Error('Not implemented') },
)
