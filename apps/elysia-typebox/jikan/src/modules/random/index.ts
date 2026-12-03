import { Elysia, t } from 'elysia'
import {
  AnimeSchema,
  AnimeImagesSchema,
  AnimeTypesSchema,
  BroadcastSchema,
  CharacterSchema,
  CharacterImagesSchema,
  DaterangeSchema,
  MalUrlSchema,
  MangaSchema,
  MangaImagesSchema,
  PeopleImagesSchema,
  PersonSchema,
  TitleSchema,
  TrailerBaseSchema,
  UserImagesSchema,
  UserProfileSchema,
} from '../../components/schemas'
import { RandomModel } from './model'

export const random = new Elysia()
  .model({
    Anime: AnimeSchema,
    AnimeImages: AnimeImagesSchema,
    AnimeTypes: AnimeTypesSchema,
    Broadcast: BroadcastSchema,
    Character: CharacterSchema,
    CharacterImages: CharacterImagesSchema,
    Daterange: DaterangeSchema,
    MalUrl: MalUrlSchema,
    Manga: MangaSchema,
    MangaImages: MangaImagesSchema,
    PeopleImages: PeopleImagesSchema,
    Person: PersonSchema,
    Title: TitleSchema,
    TrailerBase: TrailerBaseSchema,
    UserImages: UserImagesSchema,
    UserProfile: UserProfileSchema,
  })
  .get('/random/anime', () => { throw new Error('Not implemented') }, {
    response: { 200: RandomModel.getRandomAnimeResponse200, 400: t.Void() },
    detail: { tags: ['random'], operationId: 'getRandomAnime' },
  })
  .get('/random/manga', () => { throw new Error('Not implemented') }, {
    response: { 200: RandomModel.getRandomMangaResponse200, 400: t.Void() },
    detail: { tags: ['random'], operationId: 'getRandomManga' },
  })
  .get('/random/characters', () => { throw new Error('Not implemented') }, {
    response: { 200: RandomModel.getRandomCharactersResponse200, 400: t.Void() },
    detail: { tags: ['random'], operationId: 'getRandomCharacters' },
  })
  .get('/random/people', () => { throw new Error('Not implemented') }, {
    response: { 200: RandomModel.getRandomPeopleResponse200, 400: t.Void() },
    detail: { tags: ['random'], operationId: 'getRandomPeople' },
  })
  .get('/random/users', () => { throw new Error('Not implemented') }, {
    response: { 200: RandomModel.getRandomUsersResponse200, 400: t.Void() },
    detail: { tags: ['random'], operationId: 'getRandomUsers' },
  })
