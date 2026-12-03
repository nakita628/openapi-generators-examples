import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FilterOverLeaguesSchema,
  FilterOverMatchesSchema,
  FilterOverSeriesSchema,
  FilterOverShortTournamentsSchema,
  FilterOverTeamsSchema,
  LeaguesSchema,
  MatchesSchema,
  RangeOverLeaguesSchema,
  RangeOverMatchesSchema,
  RangeOverSeriesSchema,
  RangeOverShortTournamentsSchema,
  RangeOverTeamsSchema,
  SearchOverLeaguesSchema,
  SearchOverMatchesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SearchOverTeamsSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  SortOverLeaguesSchema,
  SortOverMatchesSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
  SortOverTeamsSchema,
  TeamIDOrSlugSchema,
  TeamSchema,
  TeamsSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(
      type({
        'filter?': FilterOverTeamsSchema,
        'search?': SearchOverTeamsSchema,
        'sort?': SortOverTeamsSchema,
        'range?': RangeOverTeamsSchema,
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
    .output(TeamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOrSlug: t.procedure
    .input(type({ team_id_or_slug: TeamIDOrSlugSchema }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOrSlugLeagues: t.procedure
    .input(
      type({
        team_id_or_slug: TeamIDOrSlugSchema,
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
  getTeamsTeamIdOrSlugMatches: t.procedure
    .input(
      type({
        team_id_or_slug: TeamIDOrSlugSchema,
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
  getTeamsTeamIdOrSlugSeries: t.procedure
    .input(
      type({
        team_id_or_slug: TeamIDOrSlugSchema,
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
  getTeamsTeamIdOrSlugTournaments: t.procedure
    .input(
      type({
        team_id_or_slug: TeamIDOrSlugSchema,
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
