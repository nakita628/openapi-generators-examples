import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FilterOverMatchesSchema,
  FilterOverPlayersSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  MatchesSchema,
  PlayersSchema,
  RangeOverMatchesSchema,
  RangeOverPlayersSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SerieIDOrSlugSchema,
  SerieSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  SortOverMatchesSchema,
  SortOverPlayersSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
} from '../components'

const t = initTRPC.create()

export const seriesRouter = t.router({
  getSeries: t.procedure
    .input(
      type({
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
  getSeriesPast: t.procedure
    .input(
      type({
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
  getSeriesRunning: t.procedure
    .input(
      type({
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
  getSeriesUpcoming: t.procedure
    .input(
      type({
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
  getSeriesSerieIdOrSlug: t.procedure
    .input(type({ serie_id_or_slug: SerieIDOrSlugSchema }))
    .output(SerieSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesSerieIdOrSlugMatches: t.procedure
    .input(
      type({
        serie_id_or_slug: SerieIDOrSlugSchema,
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
  getSeriesSerieIdOrSlugMatchesPast: t.procedure
    .input(
      type({
        serie_id_or_slug: SerieIDOrSlugSchema,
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
  getSeriesSerieIdOrSlugMatchesRunning: t.procedure
    .input(
      type({
        serie_id_or_slug: SerieIDOrSlugSchema,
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
  getSeriesSerieIdOrSlugMatchesUpcoming: t.procedure
    .input(
      type({
        serie_id_or_slug: SerieIDOrSlugSchema,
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
  getSeriesSerieIdOrSlugPlayers: t.procedure
    .input(
      type({
        'filter?': FilterOverPlayersSchema,
        'search?': SearchOverPlayersSchema,
        'sort?': SortOverPlayersSchema,
        'range?': RangeOverPlayersSchema,
        'page?': type('number.integer >= 1').or(
          type({
            'number?': 'number.integer >= 1',
            'size?': 'number.integer >= 1 & number.integer <= 100',
            '+': 'reject',
          }),
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
        serie_id_or_slug: 'string',
      }),
    )
    .output(PlayersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesSerieIdOrSlugTournaments: t.procedure
    .input(
      type({
        serie_id_or_slug: SerieIDOrSlugSchema,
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
