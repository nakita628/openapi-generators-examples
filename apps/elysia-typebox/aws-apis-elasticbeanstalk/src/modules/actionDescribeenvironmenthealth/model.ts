import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeenvironmenthealthModel = {
  GET_DescribeEnvironmentHealthQuery: t.Object({
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    EnvironmentId: t.Optional(t.String()),
    AttributeNames: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'Status',
            'Color',
            'Causes',
            'ApplicationMetrics',
            'InstancesHealth',
            'All',
            'HealthStatus',
            'RefreshedAt',
          ],
          { default: undefined },
        ),
      ),
    ),
    Action: t.Literal('DescribeEnvironmentHealth'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeEnvironmentHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeEnvironmentHealthQuery: t.Object({
    Action: t.Literal('DescribeEnvironmentHealth'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeEnvironmentHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeenvironmenthealthModel = {
  [k in keyof typeof ActionDescribeenvironmenthealthModel]: UnwrapSchema<
    (typeof ActionDescribeenvironmenthealthModel)[k]
  >
}
