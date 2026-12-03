import { t, type UnwrapSchema } from 'elysia'
import { ContextPhotoSchema, StatSchema } from '../../components/schemas'

export const RestMethodFlickrGroupsPoolsGetcontextModel = {
  getRestMethodFlickrGroupsPoolsGetContextQuery: t.Object({
    api_key: t.String(),
    photo_id: t.String({ pattern: '^[0-9]+$' }),
    group_id: t.Optional(t.String({ pattern: '^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$' })),
  }),
  getRestMethodFlickrGroupsPoolsGetContextResponse200: t.Object({
    count: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
    nextphoto: t.Optional(ContextPhotoSchema),
    prevphoto: t.Optional(ContextPhotoSchema),
    stat: t.Optional(StatSchema),
  }),
} as const

export type RestMethodFlickrGroupsPoolsGetcontextModel = {
  [k in keyof typeof RestMethodFlickrGroupsPoolsGetcontextModel]: UnwrapSchema<
    (typeof RestMethodFlickrGroupsPoolsGetcontextModel)[k]
  >
}
