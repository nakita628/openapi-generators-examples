import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetWorkspacesserviceDescribeworkspacebundlesModel = {
  DescribeWorkspaceBundlesQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  DescribeWorkspaceBundlesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('WorkspacesService.DescribeWorkspaceBundles'),
  }),
} as const

export type XAmzTargetWorkspacesserviceDescribeworkspacebundlesModel = {
  [k in keyof typeof XAmzTargetWorkspacesserviceDescribeworkspacebundlesModel]: UnwrapSchema<
    (typeof XAmzTargetWorkspacesserviceDescribeworkspacebundlesModel)[k]
  >
}
