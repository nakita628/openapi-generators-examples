import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwssimbaapiserviceV20180301DescribefilesystemsModel = {
  DescribeFileSystemsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeFileSystemsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSSimbaAPIService_v20180301.DescribeFileSystems'),
  }),
} as const

export type XAmzTargetAwssimbaapiserviceV20180301DescribefilesystemsModel = {
  [k in keyof typeof XAmzTargetAwssimbaapiserviceV20180301DescribefilesystemsModel]: UnwrapSchema<
    (typeof XAmzTargetAwssimbaapiserviceV20180301DescribefilesystemsModel)[k]
  >
}
