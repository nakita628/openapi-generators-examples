import { Elysia } from 'elysia'
import {
  PlayerHoleSchema,
  PlayerRoundSchema,
  PlayerTournamentSchema,
} from '../../components/schemas'
import { PlayertournamentstatsbyplayerModel } from './model'

export const playertournamentstatsbyplayer = new Elysia()
  .model({
    PlayerHole: PlayerHoleSchema,
    PlayerRound: PlayerRoundSchema,
    PlayerTournament: PlayerTournamentSchema,
  })
  .get('/:format/PlayerTournamentStatsByPlayer/:tournamentid/:playerid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayertournamentstatsbyplayerModel.PlayerTournamentStatsByPlayerParams,
    response: { 200: 'PlayerTournament' },
    detail: {
      tags: [],
      summary: 'Player Tournament Stats By Player',
      operationId: 'PlayerTournamentStatsByPlayer',
    },
  })
