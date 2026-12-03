import { t, type UnwrapSchema } from 'elysia'
import { PersonSchema, StatSchema } from '../../components/schemas'

export const RestMethodFlickrPeopleGetinfoModel = {
  getPersonByIDQuery: t.Object({
    api_key: t.String(),
    user_id: t.Optional(t.String({ pattern: '^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$' })),
  }),
  getPersonByIDResponse200: t.Object({
    person: t.Optional(PersonSchema),
    stat: t.Optional(StatSchema),
  }),
} as const

export type RestMethodFlickrPeopleGetinfoModel = {
  [k in keyof typeof RestMethodFlickrPeopleGetinfoModel]: UnwrapSchema<
    (typeof RestMethodFlickrPeopleGetinfoModel)[k]
  >
}
