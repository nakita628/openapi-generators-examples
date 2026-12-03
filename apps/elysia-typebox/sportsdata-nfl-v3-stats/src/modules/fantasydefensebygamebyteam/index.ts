import { Elysia } from 'elysia'
import { FantasyDefenseGameSchema, ScoringDetailSchema } from '../../components/schemas'
import { FantasydefensebygamebyteamModel } from './model'

export const fantasydefensebygamebyteam = new Elysia()
  .model({ FantasyDefenseGame: FantasyDefenseGameSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/FantasyDefenseByGameByTeam/:season/:week/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: FantasydefensebygamebyteamModel.FantasyDefenseGameStatsByTeamParams,
    response: { 200: 'FantasyDefenseGame' },
    detail: {
      tags: [],
      summary: 'Fantasy Defense Game Stats by Team',
      operationId: 'FantasyDefenseGameStatsByTeam',
    },
  })
