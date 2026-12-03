import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    validator(
      'json',
      z.object({
        emails: z.array(z.email()),
        message: z
          .string()
          .meta({
            examples: [
              'I use ExaVault for secure file sending, and so should you. Follow my link to sign up for a trial.',
            ],
          }),
      }),
    ),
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
    validator('param', z.object({ username: z.string() })),
    validator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
