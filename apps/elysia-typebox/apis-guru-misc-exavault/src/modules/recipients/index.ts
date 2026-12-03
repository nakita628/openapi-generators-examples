import { Elysia } from 'elysia'
import { ShareRecipientsResponseSchema } from '../../components/schemas'
import { RecipientsModel } from './model'

export const recipients = new Elysia()
  .model({ ShareRecipientsResponse: ShareRecipientsResponseSchema })
  .post('/recipients/shares/invites/:shareId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RecipientsModel.resendInvitationsForShareParams,
    headers: RecipientsModel.resendInvitationsForShareHeaders,
    body: RecipientsModel.resendInvitationsForShareBody,
    response: { 201: 'ShareRecipientsResponse' },
    detail: {
      tags: ['Recipients'],
      summary: 'Resend invitations to share recipients',
      description:
        'Resend invitations to one or all recipients attached to specified share. The most recent message that was sent for the share will be re-used for this email.\n\nYou can use [GET /shares/{id}](#operation/getShareById) to view the recipient list and message history for a share. Use [PATCH /shares/{id}](#operation/updateShareById) to add or remove recipients.',
      operationId: 'resendInvitationsForShare',
    },
  })
