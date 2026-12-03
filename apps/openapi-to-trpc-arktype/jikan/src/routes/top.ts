import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnimeMetaSchema,
  AnimeReviewSchema,
  AnimeSearchQueryRatingSchema,
  AnimeSearchQueryTypeSchema,
  AnimeSearchSchema,
  CharactersSearchSchema,
  MangaMetaSchema,
  MangaReviewSchema,
  MangaSearchQueryTypeSchema,
  MangaSearchSchema,
  PaginationSchema,
  PeopleSearchSchema,
  TopAnimeFilterSchema,
  TopMangaFilterSchema,
  TopReviewsTypeEnumSchema,
  UserMetaSchema,
} from '../components'

const t = initTRPC.create()

export const topRouter = t.router({
  getTopAnime: t.procedure
    .input(
      type({
        'type?': AnimeSearchQueryTypeSchema,
        'filter?': TopAnimeFilterSchema,
        'rating?': AnimeSearchQueryRatingSchema,
        'sfw?': 'boolean',
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopManga: t.procedure
    .input(
      type({
        'type?': MangaSearchQueryTypeSchema,
        'filter?': TopMangaFilterSchema,
        'page?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(MangaSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopPeople: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(PeopleSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopCharacters: t.procedure
    .input(type({ 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(CharactersSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopReviews: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'type?': TopReviewsTypeEnumSchema,
        'preliminary?': 'boolean',
        'spoilers?': 'boolean',
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'data?': type(
              type(
                type(
                  type(type({ 'user?': UserMetaSchema })).and(type({ 'anime?': AnimeMetaSchema })),
                ).and(AnimeReviewSchema),
              ).or(
                type(
                  type(type({ 'user?': UserMetaSchema })).and(type({ 'manga?': MangaMetaSchema })),
                ).and(MangaReviewSchema),
              ),
            ).array(),
          }),
        ).and(PaginationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
