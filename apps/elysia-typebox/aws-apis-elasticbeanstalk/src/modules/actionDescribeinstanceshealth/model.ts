import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeinstanceshealthModel = {
  GET_DescribeInstancesHealthQuery: t.Object({
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    EnvironmentId: t.Optional(t.String()),
    AttributeNames: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'HealthStatus',
            'Color',
            'Causes',
            'ApplicationMetrics',
            'RefreshedAt',
            'LaunchedAt',
            'System',
            'Deployment',
            'AvailabilityZone',
            'InstanceType',
            'All',
          ],
          { default: undefined },
        ),
      ),
    ),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    Action: t.Literal('DescribeInstancesHealth'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeInstancesHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeInstancesHealthQuery: t.Object({
    Action: t.Literal('DescribeInstancesHealth'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeInstancesHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeinstanceshealthModel = {
  [k in keyof typeof ActionDescribeinstanceshealthModel]: UnwrapSchema<
    (typeof ActionDescribeinstanceshealthModel)[k]
  >
}
