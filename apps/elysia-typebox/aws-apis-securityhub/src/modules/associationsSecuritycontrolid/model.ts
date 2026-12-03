import { t, type UnwrapSchema } from 'elysia'

export const AssociationsSecuritycontrolidModel = {
  ListStandardsControlAssociationsQuery: t.Object({
    SecurityControlId: t.String({ pattern: '.*\\S.*' }),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListStandardsControlAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AssociationsSecuritycontrolidModel = {
  [k in keyof typeof AssociationsSecuritycontrolidModel]: UnwrapSchema<
    (typeof AssociationsSecuritycontrolidModel)[k]
  >
}
