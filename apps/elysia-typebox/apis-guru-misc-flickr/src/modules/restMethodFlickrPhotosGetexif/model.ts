import { t, type UnwrapSchema } from 'elysia'
import { StatSchema } from '../../components/schemas'

export const RestMethodFlickrPhotosGetexifModel = {
  getPhotoExifByIDQuery: t.Object({
    api_key: t.String(),
    photo_id: t.String({ pattern: '^[0-9]+$' }),
    secret: t.Optional(t.String()),
  }),
  getPhotoExifByIDResponse200: t.Object({
    photo: t.Optional(
      t.Object({
        camera: t.Optional(t.String()),
        exif: t.Optional(
          t.Array(
            t.Object({
              label: t.Optional(t.String()),
              raw: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
              tag: t.Optional(t.String()),
              tagspace: t.Optional(t.String()),
              tagspaceid: t.Optional(t.String()),
            }),
          ),
        ),
        farm: t.Optional(t.String()),
        id: t.Optional(t.String()),
        secret: t.Optional(t.String()),
        server: t.Optional(t.String()),
      }),
    ),
    stat: t.Optional(StatSchema),
  }),
} as const

export type RestMethodFlickrPhotosGetexifModel = {
  [k in keyof typeof RestMethodFlickrPhotosGetexifModel]: UnwrapSchema<
    (typeof RestMethodFlickrPhotosGetexifModel)[k]
  >
}
