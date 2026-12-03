import { t, type UnwrapSchema } from 'elysia'
import { AccountDetailsSchema, NonEmptyStringSchema } from '../../components/schemas'

export const MembersModel = {
  ListMembersQuery: t.Object({
    OnlyAssociated: t.Optional(t.Boolean()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    NextToken: t.Optional(t.String()),
  }),
  ListMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMembersBody: t.Object({
    AccountDetails: t.Array(AccountDetailsSchema, {
      description:
        'The list of accounts to associate with the Security Hub administrator account. For each account, the list includes the account ID and optionally the email address.',
    }),
  }),
  DeleteMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteMembersBody: t.Object({
    AccountIds: t.Array(NonEmptyStringSchema, {
      description: 'The list of account IDs for the member accounts to delete.',
    }),
  }),
  DisassociateMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateMembersBody: t.Object({
    AccountIds: t.Array(NonEmptyStringSchema, {
      description:
        'The account IDs of the member accounts to disassociate from the administrator account.',
    }),
  }),
  GetMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMembersBody: t.Object({
    AccountIds: t.Array(NonEmptyStringSchema, {
      description:
        'The list of account IDs for the Security Hub member accounts to return the details for. ',
    }),
  }),
  InviteMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  InviteMembersBody: t.Object({
    AccountIds: t.Array(NonEmptyStringSchema, {
      description:
        'The list of account IDs of the Amazon Web Services accounts to invite to Security Hub as members. ',
    }),
  }),
} as const

export type MembersModel = {
  [k in keyof typeof MembersModel]: UnwrapSchema<(typeof MembersModel)[k]>
}
