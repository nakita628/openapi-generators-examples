import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ShareRecipientsResponseSchema } from '../components'

export const recipientsHandler = new Hono().post(
  '/recipients/shares/invites/:shareId',
  describeRoute({
    description:
      'Resend invitations to one or all recipients attached to specified share. The most recent message that was sent for the share will be re-used for this email.\n\nYou can use [GET /shares/{id}](#operation/getShareById) to view the recipient list and message history for a share. Use [PATCH /shares/{id}](#operation/updateShareById) to add or remove recipients.',
    operationId: 'resendInvitationsForShare',
    responses: {
      '201': {
        content: {
          'application/json': {
            example: {
              data: ['test+3@example.com', 'test+4@example.com', 'test+5@example.com'],
              responseStatus: 201,
            },
            schema: resolver(ShareRecipientsResponseSchema),
          },
        },
        description: 'Successful operation',
      },
    },
    summary: 'Resend invitations to share recipients',
    tags: ['Recipients'],
  }),
  validator(
    'param',
    type({
      shareId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  validator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
  validator(
    'json',
    type({
      'recipientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'ID number of recipient to send a new invitation to.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
