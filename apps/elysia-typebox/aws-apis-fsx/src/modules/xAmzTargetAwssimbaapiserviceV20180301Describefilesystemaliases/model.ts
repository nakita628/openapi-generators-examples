import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwssimbaapiserviceV20180301DescribefilesystemaliasesModel = {
  DescribeFileSystemAliasesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeFileSystemAliasesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSSimbaAPIService_v20180301.DescribeFileSystemAliases'),
  }),
} as const

export type XAmzTargetAwssimbaapiserviceV20180301DescribefilesystemaliasesModel = {
  [
    k in keyof typeof XAmzTargetAwssimbaapiserviceV20180301DescribefilesystemaliasesModel
  ]: UnwrapSchema<(typeof XAmzTargetAwssimbaapiserviceV20180301DescribefilesystemaliasesModel)[k]>
}
