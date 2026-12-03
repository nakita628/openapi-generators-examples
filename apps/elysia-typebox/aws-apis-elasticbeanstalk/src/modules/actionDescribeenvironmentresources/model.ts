import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeenvironmentresourcesModel = {
  GET_DescribeEnvironmentResourcesQuery: t.Object({
    EnvironmentId: t.Optional(t.String()),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    Action: t.Literal('DescribeEnvironmentResources'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeEnvironmentResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeEnvironmentResourcesQuery: t.Object({
    Action: t.Literal('DescribeEnvironmentResources'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeEnvironmentResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeenvironmentresourcesModel = {
  [k in keyof typeof ActionDescribeenvironmentresourcesModel]: UnwrapSchema<
    (typeof ActionDescribeenvironmentresourcesModel)[k]
  >
}
