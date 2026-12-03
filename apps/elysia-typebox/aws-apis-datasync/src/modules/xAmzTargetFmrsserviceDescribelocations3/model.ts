import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetFmrsserviceDescribelocations3Model = {
  DescribeLocationS3Headers: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('FmrsService.DescribeLocationS3'),
  }),
} as const

export type XAmzTargetFmrsserviceDescribelocations3Model = {
  [k in keyof typeof XAmzTargetFmrsserviceDescribelocations3Model]: UnwrapSchema<
    (typeof XAmzTargetFmrsserviceDescribelocations3Model)[k]
  >
}
