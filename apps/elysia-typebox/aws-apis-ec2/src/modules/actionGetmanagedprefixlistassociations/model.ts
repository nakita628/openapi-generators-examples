import { t, type UnwrapSchema } from 'elysia'

export const ActionGetmanagedprefixlistassociationsModel = {
  GET_GetManagedPrefixListAssociationsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    PrefixListId: t.String(),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 255 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetManagedPrefixListAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetManagedPrefixListAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetManagedPrefixListAssociationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetManagedPrefixListAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetManagedPrefixListAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetmanagedprefixlistassociationsModel = {
  [k in keyof typeof ActionGetmanagedprefixlistassociationsModel]: UnwrapSchema<
    (typeof ActionGetmanagedprefixlistassociationsModel)[k]
  >
}
