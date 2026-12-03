import { Elysia } from 'elysia'
import { PlayerGameSchema, ScoringDetailSchema } from '../../components/schemas'
import { GameleagueleadersModel } from './model'

export const gameleagueleaders = new Elysia()
  .model({ PlayerGame: PlayerGameSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/GameLeagueLeaders/:season/:week/:position/:column', ({ params }) => { throw new Error('Not implemented') }, {
    params: GameleagueleadersModel.LeagueLeadersByWeekParams,
    response: { 200: GameleagueleadersModel.LeagueLeadersByWeekResponse200 },
    detail: { tags: [], summary: 'League Leaders by Week', operationId: 'LeagueLeadersByWeek' },
  })
