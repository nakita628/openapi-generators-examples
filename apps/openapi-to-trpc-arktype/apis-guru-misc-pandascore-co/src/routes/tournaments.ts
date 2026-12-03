import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BracketsSchema,
  FilterOverBracketsSchema,
  FilterOverMatchesSchema,
  FilterOverPlayersSchema,
  FilterOverShortTournamentsSchema,
  FilterOverTeamsSchema,
  MatchesSchema,
  PlayersSchema,
  RangeOverBracketsSchema,
  RangeOverMatchesSchema,
  RangeOverPlayersSchema,
  RangeOverShortTournamentsSchema,
  RangeOverTeamsSchema,
  SearchOverBracketsSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  SearchOverShortTournamentsSchema,
  SearchOverTeamsSchema,
  ShortTournamentsSchema,
  SortOverBracketsSchema,
  SortOverMatchesSchema,
  SortOverPlayersSchema,
  SortOverShortTournamentsSchema,
  SortOverTeamsSchema,
  StandingsSchema,
  TeamsSchema,
  TournamentIDOrSlugSchema,
  TournamentRostersSchema,
  TournamentSchema,
} from '../components'

const t = initTRPC.create()

export const tournamentsRouter = t.router({
  getTournaments: t.procedure
    .input(
      type({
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
  getTournamentsPast: t.procedure
    .input(
      type({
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
  getTournamentsRunning: t.procedure
    .input(
      type({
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
  getTournamentsUpcoming: t.procedure
    .input(
      type({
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
  getTournamentsTournamentIdOrSlug: t.procedure
    .input(type({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
    .output(TournamentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugBrackets: t.procedure
    .input(
      type({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
        'filter?': FilterOverBracketsSchema,
        'range?': RangeOverBracketsSchema,
        'sort?': SortOverBracketsSchema,
        'search?': SearchOverBracketsSchema,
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
    .output(BracketsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugMatches: t.procedure
    .input(
      type({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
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
  getTournamentsTournamentIdOrSlugPlayers: t.procedure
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
        tournament_id_or_slug: 'string',
      }),
    )
    .output(PlayersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugRosters: t.procedure
    .input(type({ tournament_id_or_slug: TournamentIDOrSlugSchema }))
    .output(TournamentRostersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugStandings: t.procedure
    .input(
      type({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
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
    .output(StandingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTournamentsTournamentIdOrSlugTeams: t.procedure
    .input(
      type({
        tournament_id_or_slug: TournamentIDOrSlugSchema,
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
})
