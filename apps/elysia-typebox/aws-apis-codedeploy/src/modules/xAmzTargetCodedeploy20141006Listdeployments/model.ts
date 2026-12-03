import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCodedeploy20141006ListdeploymentsModel = {
  ListDeploymentsQuery: t.Object({ nextToken: t.Optional(t.String()) }),
  ListDeploymentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CodeDeploy_20141006.ListDeployments'),
  }),
} as const

export type XAmzTargetCodedeploy20141006ListdeploymentsModel = {
  [k in keyof typeof XAmzTargetCodedeploy20141006ListdeploymentsModel]: UnwrapSchema<
    (typeof XAmzTargetCodedeploy20141006ListdeploymentsModel)[k]
  >
}
