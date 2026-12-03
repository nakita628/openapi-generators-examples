import { t, type UnwrapSchema } from 'elysia'

export const ActionDetachvolumeModel = {
  GET_DetachVolumeQuery: t.Object({
    Device: t.Optional(t.String()),
    Force: t.Optional(t.Boolean()),
    InstanceId: t.Optional(t.String()),
    VolumeId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DetachVolume'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DetachVolumeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetachVolumeQuery: t.Object({
    Action: t.Literal('DetachVolume'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DetachVolumeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetachvolumeModel = {
  [k in keyof typeof ActionDetachvolumeModel]: UnwrapSchema<(typeof ActionDetachvolumeModel)[k]>
}
