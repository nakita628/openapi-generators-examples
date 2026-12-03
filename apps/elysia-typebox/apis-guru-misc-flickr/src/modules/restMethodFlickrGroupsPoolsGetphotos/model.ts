import { t, type UnwrapSchema } from 'elysia'
import { PhotoSchema } from '../../components/schemas'

export const RestMethodFlickrGroupsPoolsGetphotosModel = {
  getGroupPhotosByIDQuery: t.Object({
    api_key: t.String(),
    group_id: t.Optional(t.String({ pattern: '^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$' })),
  }),
  getGroupPhotosByIDResponse200: t.Object({ photos: t.Optional(t.Array(PhotoSchema)) }),
} as const

export type RestMethodFlickrGroupsPoolsGetphotosModel = {
  [k in keyof typeof RestMethodFlickrGroupsPoolsGetphotosModel]: UnwrapSchema<
    (typeof RestMethodFlickrGroupsPoolsGetphotosModel)[k]
  >
}
