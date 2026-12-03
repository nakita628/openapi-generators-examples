import { t, type UnwrapSchema } from 'elysia'

export const ActionListimagesinrecyclebinModel = {
  GET_ListImagesInRecycleBinQuery: t.Object({
    ImageId: t.Optional(t.Array(t.String())),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ListImagesInRecycleBin'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ListImagesInRecycleBinHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListImagesInRecycleBinQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListImagesInRecycleBin'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ListImagesInRecycleBinHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListimagesinrecyclebinModel = {
  [k in keyof typeof ActionListimagesinrecyclebinModel]: UnwrapSchema<
    (typeof ActionListimagesinrecyclebinModel)[k]
  >
}
