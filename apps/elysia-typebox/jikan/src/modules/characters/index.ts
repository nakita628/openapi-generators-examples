import { Elysia, t } from 'elysia'
import {
  AnimeImagesSchema,
  AnimeMetaSchema,
  CharacterSchema,
  CharacterAnimeSchema,
  CharacterFullSchema,
  CharacterImagesSchema,
  CharacterMangaSchema,
  CharacterPicturesSchema,
  CharacterVoiceActorsSchema,
  CharactersSearchSchema,
  MangaImagesSchema,
  MangaMetaSchema,
  PaginationPlusSchema,
  PeopleImagesSchema,
  PersonMetaSchema,
} from '../../components/schemas'
import { CharactersModel } from './model'

export const characters = new Elysia()
  .model({
    AnimeImages: AnimeImagesSchema,
    AnimeMeta: AnimeMetaSchema,
    Character: CharacterSchema,
    CharacterAnime: CharacterAnimeSchema,
    CharacterFull: CharacterFullSchema,
    CharacterImages: CharacterImagesSchema,
    CharacterManga: CharacterMangaSchema,
    CharacterPictures: CharacterPicturesSchema,
    CharacterVoiceActors: CharacterVoiceActorsSchema,
    CharactersSearch: CharactersSearchSchema,
    MangaImages: MangaImagesSchema,
    MangaMeta: MangaMetaSchema,
    PaginationPlus: PaginationPlusSchema,
    PeopleImages: PeopleImagesSchema,
    PersonMeta: PersonMetaSchema,
  })
  .get('/characters/:id/full', ({ params }) => { throw new Error('Not implemented') }, {
    params: CharactersModel.getCharacterFullByIdParams,
    response: { 200: CharactersModel.getCharacterFullByIdResponse200, 400: t.Void() },
    detail: { tags: ['characters'], operationId: 'getCharacterFullById' },
  })
  .get('/characters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CharactersModel.getCharacterByIdParams,
    response: { 200: CharactersModel.getCharacterByIdResponse200, 400: t.Void() },
    detail: { tags: ['characters'], operationId: 'getCharacterById' },
  })
  .get('/characters/:id/anime', ({ params }) => { throw new Error('Not implemented') }, {
    params: CharactersModel.getCharacterAnimeParams,
    response: { 200: 'CharacterAnime', 400: t.Void() },
    detail: { tags: ['characters'], operationId: 'getCharacterAnime' },
  })
  .get('/characters/:id/manga', ({ params }) => { throw new Error('Not implemented') }, {
    params: CharactersModel.getCharacterMangaParams,
    response: { 200: 'CharacterManga', 400: t.Void() },
    detail: { tags: ['characters'], operationId: 'getCharacterManga' },
  })
  .get('/characters/:id/voices', ({ params }) => { throw new Error('Not implemented') }, {
    params: CharactersModel.getCharacterVoiceActorsParams,
    response: { 200: 'CharacterVoiceActors', 400: t.Void() },
    detail: { tags: ['characters'], operationId: 'getCharacterVoiceActors' },
  })
  .get('/characters/:id/pictures', ({ params }) => { throw new Error('Not implemented') }, {
    params: CharactersModel.getCharacterPicturesParams,
    response: { 200: 'CharacterPictures', 400: t.Void() },
    detail: { tags: ['characters'], operationId: 'getCharacterPictures' },
  })
  .get('/characters', ({ query }) => { throw new Error('Not implemented') }, {
    query: CharactersModel.getCharactersSearchQuery,
    response: { 200: 'CharactersSearch', 400: t.Void() },
    detail: { tags: ['characters'], operationId: 'getCharactersSearch' },
  })
