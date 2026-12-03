import { t, type UnwrapSchema } from 'elysia'

export const RecipientsModel = {
  resendInvitationsForShareParams: t.Object({ shareId: t.Integer({ maximum: 9007199254740991 }) }),
  resendInvitationsForShareHeaders: t.Object({
    'ev-api-key': t.String(),
    'ev-access-token': t.String(),
  }),
  resendInvitationsForShareBody: t.Object(
    {
      recipientId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'ID number of recipient to send a new invitation to.',
        }),
      ),
    },
    { title: 'ResendInvitationsRequestBody' },
  ),
} as const

export type RecipientsModel = {
  [k in keyof typeof RecipientsModel]: UnwrapSchema<(typeof RecipientsModel)[k]>
}
