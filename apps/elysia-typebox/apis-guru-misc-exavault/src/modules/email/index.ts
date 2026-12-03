import { Elysia } from 'elysia'
import { EmptyResponseSchema } from '../../components/schemas'
import { EmailModel } from './model'

export const email = new Elysia()
  .model({ EmptyResponse: EmptyResponseSchema })
  .post('/email/referral', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EmailModel.sendReferralEmailHeaders,
    body: EmailModel.sendReferralEmailBody,
    response: { 201: 'EmptyResponse' },
    detail: {
      tags: ['Email'],
      summary: 'Send referral email to a given address',
      description:
        "Invite a friend to sign up for a free trial of ExaVault. Send a [referral](/lp/referafriend/) email to an email address. If the recipient signs up for ExaVault, we'll apply a credit to your account for the referral. ",
      operationId: 'sendReferralEmail',
    },
  })
  .post('/email/welcome/:username', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmailModel.sendWelcomeEmailParams,
    headers: EmailModel.sendWelcomeEmailHeaders,
    response: { 201: 'EmptyResponse' },
    detail: {
      tags: ['Email'],
      summary: 'Resend welcome email to specific user',
      description:
        'Send a welcome email to a user. The contents of the welcome email can be set by [PATCH /accounts](#operation/updateAccount).',
      operationId: 'sendWelcomeEmail',
    },
  })
