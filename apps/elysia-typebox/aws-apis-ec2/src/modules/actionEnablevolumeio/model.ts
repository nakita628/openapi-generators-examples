import { t, type UnwrapSchema } from 'elysia'

export const ActionEnablevolumeioModel = {
  GET_EnableVolumeIOQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    VolumeId: t.String(),
    Action: t.Literal('EnableVolumeIO'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_EnableVolumeIOHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableVolumeIOQuery: t.Object({
    Action: t.Literal('EnableVolumeIO'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_EnableVolumeIOHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnablevolumeioModel = {
  [k in keyof typeof ActionEnablevolumeioModel]: UnwrapSchema<(typeof ActionEnablevolumeioModel)[k]>
}
