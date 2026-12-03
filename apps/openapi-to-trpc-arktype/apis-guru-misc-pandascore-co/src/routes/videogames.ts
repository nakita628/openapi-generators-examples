import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FilterOverLeaguesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  FilterOverShortVideogameVersionsSchema,
  LeaguesSchema,
  RangeOverLeaguesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  RangeOverShortVideogameVersionsSchema,
  SearchOverLeaguesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SearchOverShortVideogameVersionsSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  ShortVideogameVersionsSchema,
  SortOverLeaguesSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
  SortOverShortVideogameVersionsSchema,
  VideogameIDOrSlugSchema,
  VideogameSchema,
  VideogamesSchema,
} from '../components'

const t = initTRPC.create()

export const videogamesRouter = t.router({
  getVideogames: t.procedure
    .input(
      type({
        'page?': type('number.integer >= 1').or(
          type({
            'number?': 'number.integer >= 1',
            'size?': 'number.integer >= 1 & number.integer <= 100',
            '+': 'reject',
          }),
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(VideogamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideogamesVideogameIdOrSlug: t.procedure
    .input(type({ videogame_id_or_slug: VideogameIDOrSlugSchema }))
    .output(VideogameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideogamesVideogameIdOrSlugLeagues: t.procedure
    .input(
      type({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        'search?': SearchOverLeaguesSchema,
        'sort?': SortOverLeaguesSchema,
        'range?': RangeOverLeaguesSchema,
        'filter?': FilterOverLeaguesSchema,
        'page?': type('number.integer >= 1').or(
          type({
            'number?': 'number.integer >= 1',
            'size?': 'number.integer >= 1 & number.integer <= 100',
            '+': 'reject',
          }),
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(LeaguesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideogamesVideogameIdOrSlugSeries: t.procedure
    .input(
      type({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        'filter?': FilterOverSeriesSchema,
        'search?': SearchOverSeriesSchema,
        'sort?': SortOverSeriesSchema,
        'range?': RangeOverSeriesSchema,
        'page?': type('number.integer >= 1').or(
          type({
            'number?': 'number.integer >= 1',
            'size?': 'number.integer >= 1 & number.integer <= 100',
            '+': 'reject',
          }),
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(SeriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideogamesVideogameIdOrSlugTournaments: t.procedure
    .input(
      type({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        'filter?': FilterOverShortTournamentsSchema,
        'range?': RangeOverShortTournamentsSchema,
        'sort?': SortOverShortTournamentsSchema,
        'search?': SearchOverShortTournamentsSchema,
        'page?': type('number.integer >= 1').or(
          type({
            'number?': 'number.integer >= 1',
            'size?': 'number.integer >= 1 & number.integer <= 100',
            '+': 'reject',
          }),
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ShortTournamentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideogamesVideogameIdOrSlugVersions: t.procedure
    .input(
      type({
        videogame_id_or_slug: VideogameIDOrSlugSchema,
        'filter?': FilterOverShortVideogameVersionsSchema,
        'range?': RangeOverShortVideogameVersionsSchema,
        'sort?': SortOverShortVideogameVersionsSchema,
        'search?': SearchOverShortVideogameVersionsSchema,
        'page?': type('number.integer >= 1').or(
          type({
            'number?': 'number.integer >= 1',
            'size?': 'number.integer >= 1 & number.integer <= 100',
            '+': 'reject',
          }),
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ShortVideogameVersionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
