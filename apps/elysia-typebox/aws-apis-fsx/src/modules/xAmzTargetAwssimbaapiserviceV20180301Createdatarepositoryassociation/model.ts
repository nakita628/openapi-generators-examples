import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwssimbaapiserviceV20180301CreatedatarepositoryassociationModel = {
  CreateDataRepositoryAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSSimbaAPIService_v20180301.CreateDataRepositoryAssociation'),
  }),
} as const

export type XAmzTargetAwssimbaapiserviceV20180301CreatedatarepositoryassociationModel = {
  [
    k in keyof typeof XAmzTargetAwssimbaapiserviceV20180301CreatedatarepositoryassociationModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwssimbaapiserviceV20180301CreatedatarepositoryassociationModel)[k]
  >
}
