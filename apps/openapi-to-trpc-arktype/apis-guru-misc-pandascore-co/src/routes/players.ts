import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FilterOverMatchesSchema,
  FilterOverPlayersSchema,
  MatchesSchema,
  PlayerIDOrSlugSchema,
  PlayerSchema,
  PlayersSchema,
  RangeOverMatchesSchema,
  RangeOverPlayersSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  SortOverMatchesSchema,
  SortOverPlayersSchema,
} from '../components'

const t = initTRPC.create()

export const playersRouter = t.router({
  getPlayers: t.procedure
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
      }),
    )
    .output(PlayersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersPlayerIdOrSlug: t.procedure
    .input(type({ player_id_or_slug: PlayerIDOrSlugSchema }))
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersPlayerIdOrSlugMatches: t.procedure
    .input(
      type({
        player_id_or_slug: PlayerIDOrSlugSchema,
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
})
