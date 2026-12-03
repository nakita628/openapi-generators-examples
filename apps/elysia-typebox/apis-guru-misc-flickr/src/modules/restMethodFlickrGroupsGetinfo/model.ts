import { t, type UnwrapSchema } from 'elysia'
import { GroupSchema, StatSchema } from '../../components/schemas'

export const RestMethodFlickrGroupsGetinfoModel = {
  getGroupByIDQuery: t.Object({
    api_key: t.String(),
    group_id: t.Optional(t.String({ pattern: '^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$' })),
    group_path_alias: t.Optional(t.String()),
    lang: t.Optional(t.String()),
  }),
  getGroupByIDResponse200: t.Object({
    group: t.Optional(GroupSchema),
    stat: t.Optional(StatSchema),
  }),
} as const

export type RestMethodFlickrGroupsGetinfoModel = {
  [k in keyof typeof RestMethodFlickrGroupsGetinfoModel]: UnwrapSchema<
    (typeof RestMethodFlickrGroupsGetinfoModel)[k]
  >
}
