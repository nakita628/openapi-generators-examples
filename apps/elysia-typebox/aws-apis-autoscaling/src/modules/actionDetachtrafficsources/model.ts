import { t, type UnwrapSchema } from 'elysia'
import { TrafficSourceIdentifierSchema } from '../../components/schemas'

export const ActionDetachtrafficsourcesModel = {
  GET_DetachTrafficSourcesQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    TrafficSources: t.Array(TrafficSourceIdentifierSchema),
    Action: t.Literal('DetachTrafficSources'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DetachTrafficSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetachTrafficSourcesQuery: t.Object({
    Action: t.Literal('DetachTrafficSources'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DetachTrafficSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetachtrafficsourcesModel = {
  [k in keyof typeof ActionDetachtrafficsourcesModel]: UnwrapSchema<
    (typeof ActionDetachtrafficsourcesModel)[k]
  >
}
