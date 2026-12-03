import { t, type UnwrapSchema } from 'elysia'
import { S3ObjectTagSchema } from '../../components/schemas'

export const ActionCreatestoreimagetaskModel = {
  GET_CreateStoreImageTaskQuery: t.Object({
    ImageId: t.String(),
    Bucket: t.String(),
    S3ObjectTag: t.Optional(t.Array(t.Intersect([S3ObjectTagSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateStoreImageTask'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateStoreImageTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateStoreImageTaskQuery: t.Object({
    Action: t.Literal('CreateStoreImageTask'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateStoreImageTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatestoreimagetaskModel = {
  [k in keyof typeof ActionCreatestoreimagetaskModel]: UnwrapSchema<
    (typeof ActionCreatestoreimagetaskModel)[k]
  >
}
