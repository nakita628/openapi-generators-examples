import { Elysia } from 'elysia'
import {
  LeaderboardSchema,
  PlayerHoleSchema,
  PlayerRoundSchema,
  PlayerTournamentSchema,
  RoundSchema,
  TournamentSchema,
} from '../../components/schemas'
import { LeaderboardModel } from './model'

export const leaderboard = new Elysia()
  .model({
    Leaderboard: LeaderboardSchema,
    PlayerHole: PlayerHoleSchema,
    PlayerRound: PlayerRoundSchema,
    PlayerTournament: PlayerTournamentSchema,
    Round: RoundSchema,
    Tournament: TournamentSchema,
  })
  .get('/:format/Leaderboard/:tournamentid', ({ params }) => { throw new Error('Not implemented') }, {
    params: LeaderboardModel.LeaderboardParams,
    response: { 200: 'Leaderboard' },
    detail: { tags: [], summary: 'Leaderboard', operationId: 'Leaderboard' },
  })
