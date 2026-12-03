import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwssimbaapiserviceV20180301AssociatefilesystemaliasesModel = {
  AssociateFileSystemAliasesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSSimbaAPIService_v20180301.AssociateFileSystemAliases'),
  }),
} as const

export type XAmzTargetAwssimbaapiserviceV20180301AssociatefilesystemaliasesModel = {
  [
    k in keyof typeof XAmzTargetAwssimbaapiserviceV20180301AssociatefilesystemaliasesModel
  ]: UnwrapSchema<(typeof XAmzTargetAwssimbaapiserviceV20180301AssociatefilesystemaliasesModel)[k]>
}
