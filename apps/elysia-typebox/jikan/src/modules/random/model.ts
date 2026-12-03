import { t, type UnwrapSchema } from 'elysia'
import {
  AnimeSchema,
  CharacterSchema,
  MangaSchema,
  PersonSchema,
  UserProfileSchema,
} from '../../components/schemas'

export const RandomModel = {
  getRandomAnimeResponse200: t.Object({ data: t.Optional(AnimeSchema) }),
  getRandomMangaResponse200: t.Object({ data: t.Optional(MangaSchema) }),
  getRandomCharactersResponse200: t.Object({ data: t.Optional(CharacterSchema) }),
  getRandomPeopleResponse200: t.Object({ data: t.Optional(PersonSchema) }),
  getRandomUsersResponse200: t.Object({ data: t.Optional(UserProfileSchema) }),
} as const

export type RandomModel = { [k in keyof typeof RandomModel]: UnwrapSchema<(typeof RandomModel)[k]> }
