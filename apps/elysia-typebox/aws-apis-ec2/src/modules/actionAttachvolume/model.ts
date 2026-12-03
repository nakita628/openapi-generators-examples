import { t, type UnwrapSchema } from 'elysia'

export const ActionAttachvolumeModel = {
  GET_AttachVolumeQuery: t.Object({
    Device: t.String(),
    InstanceId: t.String(),
    VolumeId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AttachVolume'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AttachVolumeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AttachVolumeQuery: t.Object({
    Action: t.Literal('AttachVolume'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AttachVolumeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAttachvolumeModel = {
  [k in keyof typeof ActionAttachvolumeModel]: UnwrapSchema<(typeof ActionAttachvolumeModel)[k]>
}
