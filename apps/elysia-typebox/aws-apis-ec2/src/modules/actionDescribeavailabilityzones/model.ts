import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeavailabilityzonesModel = {
  GET_DescribeAvailabilityZonesQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    ZoneName: t.Optional(t.Array(t.String())),
    ZoneId: t.Optional(t.Array(t.String())),
    AllAvailabilityZones: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeAvailabilityZones'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeAvailabilityZonesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAvailabilityZonesQuery: t.Object({
    Action: t.Literal('DescribeAvailabilityZones'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeAvailabilityZonesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeavailabilityzonesModel = {
  [k in keyof typeof ActionDescribeavailabilityzonesModel]: UnwrapSchema<
    (typeof ActionDescribeavailabilityzonesModel)[k]
  >
}
