import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      shareId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  validator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
  validator(
    'json',
    z.object({
      recipientId: z
        .int32()
        .meta({ description: 'ID number of recipient to send a new invitation to.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
