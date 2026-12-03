import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EmptyResponseSchema } from '../components'

export const emailHandler = new Hono()
  .post(
    '/email/referral',
    describeRoute({
      description:
        "Invite a friend to sign up for a free trial of ExaVault. Send a [referral](/lp/referafriend/) email to an email address. If the recipient signs up for ExaVault, we'll apply a credit to your account for the referral. ",
      operationId: 'sendReferralEmail',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: { data: [], responseStatus: 201 },
              schema: resolver(EmptyResponseSchema),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Send referral email to a given address',
      tags: ['Email'],
    }),
    validator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    validator('json', type({ emails: 'string.email[]', message: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/welcome/:username',
    describeRoute({
      description:
        'Send a welcome email to a user. The contents of the welcome email can be set by [PATCH /accounts](#operation/updateAccount).',
      operationId: 'sendWelcomeEmail',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: { data: [], responseStatus: 201 },
              schema: resolver(EmptyResponseSchema),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Resend welcome email to specific user',
      tags: ['Email'],
    }),
    validator('param', type({ username: 'string' })),
    validator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
