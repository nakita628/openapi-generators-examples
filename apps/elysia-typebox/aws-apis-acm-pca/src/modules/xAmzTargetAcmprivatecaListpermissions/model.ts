import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAcmprivatecaListpermissionsModel = {
  ListPermissionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ACMPrivateCA.ListPermissions'),
  }),
} as const

export type XAmzTargetAcmprivatecaListpermissionsModel = {
  [k in keyof typeof XAmzTargetAcmprivatecaListpermissionsModel]: UnwrapSchema<
    (typeof XAmzTargetAcmprivatecaListpermissionsModel)[k]
  >
}
