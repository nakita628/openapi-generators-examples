import { t, type UnwrapSchema } from 'elysia'
import { TrafficSourceIdentifierSchema } from '../../components/schemas'

export const ActionAttachtrafficsourcesModel = {
  GET_AttachTrafficSourcesQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    TrafficSources: t.Array(TrafficSourceIdentifierSchema),
    Action: t.Literal('AttachTrafficSources'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_AttachTrafficSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AttachTrafficSourcesQuery: t.Object({
    Action: t.Literal('AttachTrafficSources'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_AttachTrafficSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAttachtrafficsourcesModel = {
  [k in keyof typeof ActionAttachtrafficsourcesModel]: UnwrapSchema<
    (typeof ActionAttachtrafficsourcesModel)[k]
  >
}
