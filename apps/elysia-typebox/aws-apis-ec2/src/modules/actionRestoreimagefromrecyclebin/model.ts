import { t, type UnwrapSchema } from 'elysia'

export const ActionRestoreimagefromrecyclebinModel = {
  GET_RestoreImageFromRecycleBinQuery: t.Object({
    ImageId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('RestoreImageFromRecycleBin'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RestoreImageFromRecycleBinHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreImageFromRecycleBinQuery: t.Object({
    Action: t.Literal('RestoreImageFromRecycleBin'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RestoreImageFromRecycleBinHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoreimagefromrecyclebinModel = {
  [k in keyof typeof ActionRestoreimagefromrecyclebinModel]: UnwrapSchema<
    (typeof ActionRestoreimagefromrecyclebinModel)[k]
  >
}
