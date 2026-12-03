import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const MembersModel = {
  ListMembersQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    nextToken: t.Optional(t.String()),
    onlyAssociated: t.Optional(t.String()),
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
  CreateMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMemberBody: t.Object({
    account: t.Object(
      {
        accountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        email: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      {
        description:
          'Specifies the details of an account to associate with an Amazon Macie administrator account.',
      },
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      }),
    ),
  }),
  GetMemberParams: t.Object({ id: t.String() }),
  GetMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteMemberParams: t.Object({ id: t.String() }),
  DeleteMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateMemberParams: t.Object({ id: t.String() }),
  DisassociateMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type MembersModel = {
  [k in keyof typeof MembersModel]: UnwrapSchema<(typeof MembersModel)[k]>
}
