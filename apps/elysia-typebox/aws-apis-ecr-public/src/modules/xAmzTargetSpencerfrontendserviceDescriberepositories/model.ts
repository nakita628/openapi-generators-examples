import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSpencerfrontendserviceDescriberepositoriesModel = {
  DescribeRepositoriesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeRepositoriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SpencerFrontendService.DescribeRepositories'),
  }),
} as const

export type XAmzTargetSpencerfrontendserviceDescriberepositoriesModel = {
  [k in keyof typeof XAmzTargetSpencerfrontendserviceDescriberepositoriesModel]: UnwrapSchema<
    (typeof XAmzTargetSpencerfrontendserviceDescriberepositoriesModel)[k]
  >
}
