import { t, type UnwrapSchema } from 'elysia'
import { PersonSchema, PersonFullSchema } from '../../components/schemas'

export const PeopleModel = {
  getPersonFullByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getPersonFullByIdResponse200: t.Object({ data: t.Optional(PersonFullSchema) }),
  getPersonByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getPersonByIdResponse200: t.Object({ data: t.Optional(PersonSchema) }),
  getPersonAnimeParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getPersonVoicesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getPersonMangaParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getPersonPicturesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getPeopleSearchQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    q: t.Optional(t.String()),
    order_by: t.Optional(
      t.UnionEnum(['mal_id', 'name', 'birthday', 'favorites'], {
        description: 'Available People order_by properties',
        default: undefined,
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(['desc', 'asc'], {
        description: 'Search query sort direction',
        default: undefined,
      }),
    ),
    letter: t.Optional(t.String()),
  }),
} as const

export type PeopleModel = { [k in keyof typeof PeopleModel]: UnwrapSchema<(typeof PeopleModel)[k]> }
