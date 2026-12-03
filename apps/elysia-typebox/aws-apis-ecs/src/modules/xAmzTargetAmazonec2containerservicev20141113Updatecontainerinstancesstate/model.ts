import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonec2containerservicev20141113UpdatecontainerinstancesstateModel = {
  UpdateContainerInstancesStateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonEC2ContainerServiceV20141113.UpdateContainerInstancesState'),
  }),
} as const

export type XAmzTargetAmazonec2containerservicev20141113UpdatecontainerinstancesstateModel = {
  [
    k in keyof typeof XAmzTargetAmazonec2containerservicev20141113UpdatecontainerinstancesstateModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAmazonec2containerservicev20141113UpdatecontainerinstancesstateModel)[k]
  >
}
