import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetPhotonadminproxyserviceDeletestackModel = {
  DeleteStackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('PhotonAdminProxyService.DeleteStack'),
  }),
} as const

export type XAmzTargetPhotonadminproxyserviceDeletestackModel = {
  [k in keyof typeof XAmzTargetPhotonadminproxyserviceDeletestackModel]: UnwrapSchema<
    (typeof XAmzTargetPhotonadminproxyserviceDeletestackModel)[k]
  >
}
