import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EntryRecommendationsSchema,
  ExternalLinksSchema,
  ForumSchema,
  MangaCharactersSchema,
  MangaFullSchema,
  MangaNewsSchema,
  MangaPicturesSchema,
  MangaReviewsSchema,
  MangaSchema,
  MangaSearchQueryOrderbySchema,
  MangaSearchQueryStatusSchema,
  MangaSearchQueryTypeSchema,
  MangaSearchSchema,
  MangaStatisticsSchema,
  MangaUserupdatesSchema,
  MoreinfoSchema,
  RelationSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const mangaRouter = t.router({
  getMangaIdFull: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': MangaFullSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': MangaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdCharacters: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(MangaCharactersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdNews: t.procedure
    .input(type({ id: 'number.integer', 'page?': 'number.integer' }))
    .output(MangaNewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdForum: t.procedure
    .input(type({ id: 'number.integer', 'filter?': "'all' | 'episode' | 'other'" }))
    .output(ForumSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdPictures: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(MangaPicturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdStatistics: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(MangaStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdMoreinfo: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(MoreinfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdRecommendations: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(EntryRecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdUserupdates: t.procedure
    .input(type({ id: 'number.integer', 'page?': 'number.integer' }))
    .output(MangaUserupdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdReviews: t.procedure
    .input(
      type({
        id: 'number.integer',
        'page?': 'number.integer',
        'preliminary?': 'boolean',
        'spoilers?': 'boolean',
      }),
    )
    .output(MangaReviewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdRelations: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': type(RelationSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdExternal: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManga: t.procedure
    .input(
      type({
        'unapproved?': 'boolean',
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'q?': 'string',
        'type?': MangaSearchQueryTypeSchema,
        'score?': 'number',
        'min_score?': 'number',
        'max_score?': 'number',
        'status?': MangaSearchQueryStatusSchema,
        'sfw?': 'boolean',
        'genres?': 'string',
        'genres_exclude?': 'string',
        'order_by?': MangaSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
        'magazines?': 'string',
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    )
    .output(MangaSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
