import { Elysia, t } from 'elysia'
import {
  AnimeImagesSchema,
  AnimeMetaSchema,
  PaginationSchema,
  TrailerSchema,
  TrailerBaseSchema,
  TrailerImagesSchema,
  WatchEpisodesSchema,
  WatchPromosSchema,
} from '../../components/schemas'
import { WatchModel } from './model'

export const watch = new Elysia()
  .model({
    AnimeImages: AnimeImagesSchema,
    AnimeMeta: AnimeMetaSchema,
    Pagination: PaginationSchema,
    Trailer: TrailerSchema,
    TrailerBase: TrailerBaseSchema,
    TrailerImages: TrailerImagesSchema,
    WatchEpisodes: WatchEpisodesSchema,
    WatchPromos: WatchPromosSchema,
  })
  .get('/watch/episodes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WatchEpisodes', 400: t.Void() },
    detail: { tags: ['watch'], operationId: 'getWatchRecentEpisodes' },
  })
  .get('/watch/episodes/popular', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WatchEpisodes', 400: t.Void() },
    detail: { tags: ['watch'], operationId: 'getWatchPopularEpisodes' },
  })
  .get('/watch/promos', ({ query }) => { throw new Error('Not implemented') }, {
    query: WatchModel.getWatchRecentPromosQuery,
    response: { 200: 'WatchPromos', 400: t.Void() },
    detail: { tags: ['watch'], operationId: 'getWatchRecentPromos' },
  })
  .get('/watch/promos/popular', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WatchPromos', 400: t.Void() },
    detail: { tags: ['watch'], operationId: 'getWatchPopularPromos' },
  })
