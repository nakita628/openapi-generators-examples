import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FilterOverLeaguesSchema,
  FilterOverMatchesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  LeagueIDOrSlugSchema,
  LeagueSchema,
  LeaguesSchema,
  MatchesSchema,
  RangeOverLeaguesSchema,
  RangeOverMatchesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  SearchOverLeaguesSchema,
  SearchOverMatchesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  SortOverLeaguesSchema,
  SortOverMatchesSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
} from '../components'

const t = initTRPC.create()

export const leaguesRouter = t.router({
  getLeagues: t.procedure
    .input(
      type({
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
  getLeaguesLeagueIdOrSlug: t.procedure
    .input(type({ league_id_or_slug: LeagueIDOrSlugSchema }))
    .output(LeagueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlugMatches: t.procedure
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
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
    .output(MatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlugMatchesPast: t.procedure
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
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
    .output(MatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlugMatchesRunning: t.procedure
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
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
    .output(MatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlugMatchesUpcoming: t.procedure
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
        'filter?': FilterOverMatchesSchema,
        'search?': SearchOverMatchesSchema,
        'sort?': SortOverMatchesSchema,
        'range?': RangeOverMatchesSchema,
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
    .output(MatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdOrSlugSeries: t.procedure
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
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
  getLeaguesLeagueIdOrSlugTournaments: t.procedure
    .input(
      type({
        league_id_or_slug: LeagueIDOrSlugSchema,
        'filter?': FilterOverShortTournamentsSchema,
        'search?': SearchOverShortTournamentsSchema,
        'sort?': SortOverShortTournamentsSchema,
        'range?': RangeOverShortTournamentsSchema,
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
})
