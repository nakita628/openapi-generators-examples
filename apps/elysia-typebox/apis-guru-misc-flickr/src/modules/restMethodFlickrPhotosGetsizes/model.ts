import { t, type UnwrapSchema } from 'elysia'
import { SizeSchema, StatSchema } from '../../components/schemas'

export const RestMethodFlickrPhotosGetsizesModel = {
  getPhotoSizesByIDQuery: t.Object({
    api_key: t.String(),
    photo_id: t.String({ pattern: '^[0-9]+$' }),
  }),
  getPhotoSizesByIDResponse200: t.Object({
    sizes: t.Optional(
      t.Object({
        canblog: t.Optional(t.Number()),
        candownload: t.Optional(t.Number()),
        canprint: t.Optional(t.Number()),
        sizes: t.Optional(t.Array(SizeSchema)),
      }),
    ),
    stat: t.Optional(StatSchema),
  }),
} as const

export type RestMethodFlickrPhotosGetsizesModel = {
  [k in keyof typeof RestMethodFlickrPhotosGetsizesModel]: UnwrapSchema<
    (typeof RestMethodFlickrPhotosGetsizesModel)[k]
  >
}
