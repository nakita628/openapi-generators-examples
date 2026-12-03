import { t, type UnwrapSchema } from 'elysia'
import { CharacterSchema, CharacterFullSchema } from '../../components/schemas'

export const CharactersModel = {
  getCharacterFullByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getCharacterFullByIdResponse200: t.Object({ data: t.Optional(CharacterFullSchema) }),
  getCharacterByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getCharacterByIdResponse200: t.Object({ data: t.Optional(CharacterSchema) }),
  getCharacterAnimeParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getCharacterMangaParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getCharacterVoiceActorsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getCharacterPicturesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getCharactersSearchQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    q: t.Optional(t.String()),
    order_by: t.Optional(
      t.UnionEnum(['mal_id', 'name', 'favorites'], {
        description: 'Available Character order_by properties',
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

export type CharactersModel = {
  [k in keyof typeof CharactersModel]: UnwrapSchema<(typeof CharactersModel)[k]>
}
