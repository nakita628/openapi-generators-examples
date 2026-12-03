import { t, type UnwrapSchema } from 'elysia'
import { PhotoResultSchema } from '../../components/schemas'

export const PhotosModel = {
  upload_photoBody: t.Form({
    device_pixel_ratio: t.Optional(
      t.Numeric({
        description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
        default: 1,
      }),
    ),
    photo: t.File({ description: 'Photo to upload.' }),
  }),
  get_photos_by_idsQuery: t.Object({
    photo_ids: t.String(),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
  }),
  get_photos_by_idsResponse200: t.Array(PhotoResultSchema),
  delete_photoParams: t.Object({ photo_id: t.String() }),
  rotate_photoParams: t.Object({ photo_id: t.String() }),
  rotate_photoQuery: t.Object({
    degrees: t.Integer({ maximum: 9007199254740991 }),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
  }),
} as const

export type PhotosModel = { [k in keyof typeof PhotosModel]: UnwrapSchema<(typeof PhotosModel)[k]> }
