import { Elysia } from 'elysia'
import {
  PlayerHoleSchema,
  PlayerRoundSchema,
  PlayerTournamentProjectionSchema,
} from '../../components/schemas'
import { PlayertournamentprojectionstatsModel } from './model'

export const playertournamentprojectionstats = new Elysia()
  .model({
    PlayerHole: PlayerHoleSchema,
    PlayerRound: PlayerRoundSchema,
    PlayerTournamentProjection: PlayerTournamentProjectionSchema,
  })
  .get('/:format/PlayerTournamentProjectionStats/:tournamentid', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      PlayertournamentprojectionstatsModel.PlayerTournamentProjectedStatsWDraftkingsSalariesParams,
    response: {
      200: PlayertournamentprojectionstatsModel.PlayerTournamentProjectedStatsWDraftkingsSalariesResponse200,
    },
    detail: {
      tags: [],
      summary: 'Player Tournament Projected Stats (w/ DraftKings Salaries)',
      operationId: 'PlayerTournamentProjectedStatsWDraftkingsSalaries',
    },
  })
