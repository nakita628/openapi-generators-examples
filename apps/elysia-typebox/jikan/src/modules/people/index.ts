import { Elysia, t } from 'elysia'
import {
  AnimeImagesSchema,
  AnimeMetaSchema,
  CharacterImagesSchema,
  CharacterMetaSchema,
  MangaImagesSchema,
  MangaMetaSchema,
  PaginationPlusSchema,
  PeopleImagesSchema,
  PeopleSearchSchema,
  PersonSchema,
  PersonAnimeSchema,
  PersonFullSchema,
  PersonMangaSchema,
  PersonPicturesSchema,
  PersonVoiceActingRolesSchema,
} from '../../components/schemas'
import { PeopleModel } from './model'

export const people = new Elysia()
  .model({
    AnimeImages: AnimeImagesSchema,
    AnimeMeta: AnimeMetaSchema,
    CharacterImages: CharacterImagesSchema,
    CharacterMeta: CharacterMetaSchema,
    MangaImages: MangaImagesSchema,
    MangaMeta: MangaMetaSchema,
    PaginationPlus: PaginationPlusSchema,
    PeopleImages: PeopleImagesSchema,
    PeopleSearch: PeopleSearchSchema,
    Person: PersonSchema,
    PersonAnime: PersonAnimeSchema,
    PersonFull: PersonFullSchema,
    PersonManga: PersonMangaSchema,
    PersonPictures: PersonPicturesSchema,
    PersonVoiceActingRoles: PersonVoiceActingRolesSchema,
  })
  .get('/people/:id/full', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.getPersonFullByIdParams,
    response: { 200: PeopleModel.getPersonFullByIdResponse200, 400: t.Void() },
    detail: { tags: ['people'], operationId: 'getPersonFullById' },
  })
  .get('/people/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.getPersonByIdParams,
    response: { 200: PeopleModel.getPersonByIdResponse200, 400: t.Void() },
    detail: { tags: ['people'], operationId: 'getPersonById' },
  })
  .get('/people/:id/anime', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.getPersonAnimeParams,
    response: { 200: 'PersonAnime', 400: t.Void() },
    detail: { tags: ['people'], operationId: 'getPersonAnime' },
  })
  .get('/people/:id/voices', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.getPersonVoicesParams,
    response: { 200: 'PersonVoiceActingRoles', 400: t.Void() },
    detail: { tags: ['people'], operationId: 'getPersonVoices' },
  })
  .get('/people/:id/manga', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.getPersonMangaParams,
    response: { 200: 'PersonManga', 400: t.Void() },
    detail: { tags: ['people'], operationId: 'getPersonManga' },
  })
  .get('/people/:id/pictures', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.getPersonPicturesParams,
    response: { 200: 'PersonPictures', 400: t.Void() },
    detail: { tags: ['people'], operationId: 'getPersonPictures' },
  })
  .get('/people', ({ query }) => { throw new Error('Not implemented') }, {
    query: PeopleModel.getPeopleSearchQuery,
    response: { 200: 'PeopleSearch', 400: t.Void() },
    detail: { tags: ['people'], operationId: 'getPeopleSearch' },
  })
