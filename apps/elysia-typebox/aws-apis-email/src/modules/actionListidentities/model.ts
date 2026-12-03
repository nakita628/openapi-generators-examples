import { t, type UnwrapSchema } from 'elysia'

export const ActionListidentitiesModel = {
  GET_ListIdentitiesQuery: t.Object({
    IdentityType: t.Optional(t.UnionEnum(['EmailAddress', 'Domain'], { default: undefined })),
    NextToken: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('ListIdentities'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ListIdentitiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListIdentitiesQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListIdentities'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ListIdentitiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListidentitiesModel = {
  [k in keyof typeof ActionListidentitiesModel]: UnwrapSchema<(typeof ActionListidentitiesModel)[k]>
}
