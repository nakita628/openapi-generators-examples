import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCodedeploy20141006ListonpremisesinstancesModel = {
  ListOnPremisesInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CodeDeploy_20141006.ListOnPremisesInstances'),
  }),
} as const

export type XAmzTargetCodedeploy20141006ListonpremisesinstancesModel = {
  [k in keyof typeof XAmzTargetCodedeploy20141006ListonpremisesinstancesModel]: UnwrapSchema<
    (typeof XAmzTargetCodedeploy20141006ListonpremisesinstancesModel)[k]
  >
}
