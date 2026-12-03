import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSimpleworkflowserviceDescribedomainModel = {
  DescribeDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SimpleWorkflowService.DescribeDomain'),
  }),
} as const

export type XAmzTargetSimpleworkflowserviceDescribedomainModel = {
  [k in keyof typeof XAmzTargetSimpleworkflowserviceDescribedomainModel]: UnwrapSchema<
    (typeof XAmzTargetSimpleworkflowserviceDescribedomainModel)[k]
  >
}
