import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAnyscalescalingplannerfrontendserviceDescribescalingplansModel = {
  DescribeScalingPlansHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AnyScaleScalingPlannerFrontendService.DescribeScalingPlans'),
  }),
} as const

export type XAmzTargetAnyscalescalingplannerfrontendserviceDescribescalingplansModel = {
  [
    k in keyof typeof XAmzTargetAnyscalescalingplannerfrontendserviceDescribescalingplansModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAnyscalescalingplannerfrontendserviceDescribescalingplansModel)[k]
  >
}
