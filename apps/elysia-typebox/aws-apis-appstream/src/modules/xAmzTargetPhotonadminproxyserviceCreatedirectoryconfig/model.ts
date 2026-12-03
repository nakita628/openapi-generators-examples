import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetPhotonadminproxyserviceCreatedirectoryconfigModel = {
  CreateDirectoryConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('PhotonAdminProxyService.CreateDirectoryConfig'),
  }),
} as const

export type XAmzTargetPhotonadminproxyserviceCreatedirectoryconfigModel = {
  [k in keyof typeof XAmzTargetPhotonadminproxyserviceCreatedirectoryconfigModel]: UnwrapSchema<
    (typeof XAmzTargetPhotonadminproxyserviceCreatedirectoryconfigModel)[k]
  >
}
