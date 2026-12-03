import { Elysia, t } from 'elysia'
import {
  AnimeSchema,
  AnimeImagesSchema,
  AnimeMetaSchema,
  AnimeReviewSchema,
  AnimeSearchSchema,
  AnimeTypesSchema,
  BroadcastSchema,
  CharacterSchema,
  CharacterImagesSchema,
  CharactersSearchSchema,
  DaterangeSchema,
  MalUrlSchema,
  MangaSchema,
  MangaImagesSchema,
  MangaMetaSchema,
  MangaReviewSchema,
  MangaSearchSchema,
  PaginationSchema,
  PaginationPlusSchema,
  PeopleImagesSchema,
  PeopleSearchSchema,
  PersonSchema,
  TitleSchema,
  TrailerBaseSchema,
  UserImagesSchema,
  UserMetaSchema,
} from '../../components/schemas'
import { TopModel } from './model'

export const top = new Elysia()
  .model({
    Anime: AnimeSchema,
    AnimeImages: AnimeImagesSchema,
    AnimeMeta: AnimeMetaSchema,
    AnimeReview: AnimeReviewSchema,
    AnimeSearch: AnimeSearchSchema,
    AnimeTypes: AnimeTypesSchema,
    Broadcast: BroadcastSchema,
    Character: CharacterSchema,
    CharacterImages: CharacterImagesSchema,
    CharactersSearch: CharactersSearchSchema,
    Daterange: DaterangeSchema,
    MalUrl: MalUrlSchema,
    Manga: MangaSchema,
    MangaImages: MangaImagesSchema,
    MangaMeta: MangaMetaSchema,
    MangaReview: MangaReviewSchema,
    MangaSearch: MangaSearchSchema,
    Pagination: PaginationSchema,
    PaginationPlus: PaginationPlusSchema,
    PeopleImages: PeopleImagesSchema,
    PeopleSearch: PeopleSearchSchema,
    Person: PersonSchema,
    Title: TitleSchema,
    TrailerBase: TrailerBaseSchema,
    UserImages: UserImagesSchema,
    UserMeta: UserMetaSchema,
  })
  .get('/top/anime', ({ query }) => { throw new Error('Not implemented') }, {
    query: TopModel.getTopAnimeQuery,
    response: { 200: 'AnimeSearch', 400: t.Void() },
    detail: { tags: ['top'], operationId: 'getTopAnime' },
  })
  .get('/top/manga', ({ query }) => { throw new Error('Not implemented') }, {
    query: TopModel.getTopMangaQuery,
    response: { 200: 'MangaSearch', 400: t.Void() },
    detail: { tags: ['top'], operationId: 'getTopManga' },
  })
  .get('/top/people', ({ query }) => { throw new Error('Not implemented') }, {
    query: TopModel.getTopPeopleQuery,
    response: { 200: 'PeopleSearch', 400: t.Void() },
    detail: { tags: ['top'], operationId: 'getTopPeople' },
  })
  .get('/top/characters', ({ query }) => { throw new Error('Not implemented') }, {
    query: TopModel.getTopCharactersQuery,
    response: { 200: 'CharactersSearch', 400: t.Void() },
    detail: { tags: ['top'], operationId: 'getTopCharacters' },
  })
  .get('/top/reviews', ({ query }) => { throw new Error('Not implemented') }, {
    query: TopModel.getTopReviewsQuery,
    response: { 200: TopModel.getTopReviewsResponse200, 400: t.Void() },
    detail: { tags: ['top'], operationId: 'getTopReviews' },
  })
