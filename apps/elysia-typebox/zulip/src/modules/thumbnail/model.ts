import { t, type UnwrapSchema } from 'elysia'
import { JsonSuccessBaseSchema } from '../../components/schemas'

export const ThumbnailModel = {
  checkThumbnailStatusParams: t.Object({
    realm_id_str: t.Integer({ maximum: 9007199254740991 }),
    filename: t.String(),
  }),
  checkThumbnailStatusResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        has_thumbnail: t.Boolean({
          description: 'A boolean indicating whether the thumbnail exists.\n',
        }),
      },
      { additionalProperties: false, example: { msg: '', result: 'success', has_thumbnail: true } },
    ),
  ]),
} as const

export type ThumbnailModel = {
  [k in keyof typeof ThumbnailModel]: UnwrapSchema<(typeof ThumbnailModel)[k]>
}
