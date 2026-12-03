import { t, type UnwrapSchema } from 'elysia'

export const TrafficDistributionGroupsModel = {
  ListTrafficDistributionGroupsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 10 })),
    nextToken: t.Optional(t.String()),
    instanceId: t.Optional(
      t.String({
        pattern:
          '^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 1,
        maxLength: 250,
      }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTrafficDistributionGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type TrafficDistributionGroupsModel = {
  [k in keyof typeof TrafficDistributionGroupsModel]: UnwrapSchema<
    (typeof TrafficDistributionGroupsModel)[k]
  >
}
