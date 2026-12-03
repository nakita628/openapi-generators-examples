import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const InvitationsModel = {
  AcceptInvitationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AcceptInvitationBody: t.Object({
    administratorAccountId: t.Optional(
      t.String({
        description: 'The Amazon Web Services account ID for the account that sent the invitation.',
      }),
    ),
    invitationId: t.String({ description: 'The unique identifier for the invitation to accept.' }),
    masterAccount: t.Optional(
      t.String({
        description:
          '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
      }),
    ),
  }),
  ListInvitationsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    nextToken: t.Optional(t.String()),
  }),
  ListInvitationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInvitationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateInvitationsBody: t.Object({
    accountIds: t.Array(StringSchema, {
      description:
        'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
    }),
    disableEmailNotification: t.Optional(
      t.Boolean({
        description:
          "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
      }),
    ),
  }),
  DeclineInvitationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeclineInvitationsBody: t.Object({
    accountIds: t.Array(StringSchema, {
      description:
        'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
    }),
  }),
  DeleteInvitationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteInvitationsBody: t.Object({
    accountIds: t.Array(StringSchema, {
      description:
        'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
    }),
  }),
  GetInvitationsCountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type InvitationsModel = {
  [k in keyof typeof InvitationsModel]: UnwrapSchema<(typeof InvitationsModel)[k]>
}
