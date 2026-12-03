import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      shareId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  validator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
  validator(
    'json',
    v.partial(
      v.object({
        recipientId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('ID number of recipient to send a new invitation to.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
