import { t, type UnwrapSchema } from 'elysia'

export const ActionCopyimageModel = {
  GET_CopyImageQuery: t.Object({
    ClientToken: t.Optional(t.String()),
    Description: t.Optional(t.String()),
    Encrypted: t.Optional(t.Boolean()),
    KmsKeyId: t.Optional(t.String()),
    Name: t.String(),
    SourceImageId: t.String(),
    SourceRegion: t.String(),
    DestinationOutpostArn: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    CopyImageTags: t.Optional(t.Boolean()),
    Action: t.Literal('CopyImage'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CopyImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CopyImageQuery: t.Object({
    Action: t.Literal('CopyImage'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CopyImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCopyimageModel = {
  [k in keyof typeof ActionCopyimageModel]: UnwrapSchema<(typeof ActionCopyimageModel)[k]>
}
