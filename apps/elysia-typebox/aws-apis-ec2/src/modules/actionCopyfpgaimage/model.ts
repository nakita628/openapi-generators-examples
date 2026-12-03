import { t, type UnwrapSchema } from 'elysia'

export const ActionCopyfpgaimageModel = {
  GET_CopyFpgaImageQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    SourceFpgaImageId: t.String(),
    Description: t.Optional(t.String()),
    Name: t.Optional(t.String()),
    SourceRegion: t.String(),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('CopyFpgaImage'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CopyFpgaImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CopyFpgaImageQuery: t.Object({
    Action: t.Literal('CopyFpgaImage'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CopyFpgaImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCopyfpgaimageModel = {
  [k in keyof typeof ActionCopyfpgaimageModel]: UnwrapSchema<(typeof ActionCopyfpgaimageModel)[k]>
}
