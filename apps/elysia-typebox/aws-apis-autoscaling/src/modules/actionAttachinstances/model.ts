import { t, type UnwrapSchema } from 'elysia'

export const ActionAttachinstancesModel = {
  GET_AttachInstancesQuery: t.Object({
    InstanceIds: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 19 }))),
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    Action: t.Literal('AttachInstances'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_AttachInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AttachInstancesQuery: t.Object({
    Action: t.Literal('AttachInstances'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_AttachInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAttachinstancesModel = {
  [k in keyof typeof ActionAttachinstancesModel]: UnwrapSchema<
    (typeof ActionAttachinstancesModel)[k]
  >
}
