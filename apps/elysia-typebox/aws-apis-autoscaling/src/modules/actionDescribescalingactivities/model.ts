import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribescalingactivitiesModel = {
  GET_DescribeScalingActivitiesQuery: t.Object({
    ActivityIds: t.Optional(t.Array(t.String())),
    AutoScalingGroupName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    IncludeDeletedGroups: t.Optional(t.Boolean()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeScalingActivities'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DescribeScalingActivitiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeScalingActivitiesQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeScalingActivities'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DescribeScalingActivitiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribescalingactivitiesModel = {
  [k in keyof typeof ActionDescribescalingactivitiesModel]: UnwrapSchema<
    (typeof ActionDescribescalingactivitiesModel)[k]
  >
}
