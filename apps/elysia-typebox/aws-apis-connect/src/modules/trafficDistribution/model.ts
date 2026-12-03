import { t, type UnwrapSchema } from 'elysia'
import { DistributionListSchema } from '../../components/schemas'

export const TrafficDistributionModel = {
  GetTrafficDistributionParams: t.Object({
    Id: t.String({
      pattern:
        '^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
    }),
  }),
  GetTrafficDistributionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTrafficDistributionParams: t.Object({
    Id: t.String({
      pattern:
        '^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
    }),
  }),
  UpdateTrafficDistributionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateTrafficDistributionBody: t.Object({
    TelephonyConfig: t.Optional(
      t.Object(
        { Distributions: t.Optional(t.Intersect([DistributionListSchema, t.Unknown()])) },
        { description: 'The distribution of traffic between the instance and its replicas.' },
      ),
    ),
  }),
} as const

export type TrafficDistributionModel = {
  [k in keyof typeof TrafficDistributionModel]: UnwrapSchema<(typeof TrafficDistributionModel)[k]>
}
