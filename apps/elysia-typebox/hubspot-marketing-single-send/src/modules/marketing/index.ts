import { Elysia, t } from 'elysia'
import {
  EmailSendStatusViewSchema,
  EventIdViewSchema,
  PublicSingleSendEmailSchema,
  PublicSingleSendRequestEggSchema,
} from '../../components/schemas'
import { MarketingModel } from './model'

export const marketing = new Elysia()
  .model({
    EmailSendStatusView: EmailSendStatusViewSchema,
    EventIdView: EventIdViewSchema,
    PublicSingleSendEmail: PublicSingleSendEmailSchema,
    PublicSingleSendRequestEgg: PublicSingleSendRequestEggSchema,
  })
  .post('/marketing/email-campaigns/2026-09/single-send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublicSingleSendRequestEgg',
    response: { 200: 'EmailSendStatusView', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Send an email',
      description: 'Send a template email to a specific recipient.',
      operationId:
        'post-/marketing/email-campaigns/2026-09/single-send_/marketing/v4/email/single-send',
      security: [{ oauth2: ['transactional-email'] }, { oauth2: ['marketing-email'] }],
    },
  })
