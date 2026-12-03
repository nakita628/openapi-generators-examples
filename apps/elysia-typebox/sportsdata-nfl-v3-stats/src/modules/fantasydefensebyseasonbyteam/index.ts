import { Elysia } from 'elysia'
import { FantasyDefenseSeasonSchema, ScoringDetailSchema } from '../../components/schemas'
import { FantasydefensebyseasonbyteamModel } from './model'

export const fantasydefensebyseasonbyteam = new Elysia()
  .model({ FantasyDefenseSeason: FantasyDefenseSeasonSchema, ScoringDetail: ScoringDetailSchema })
  .get('/:format/FantasyDefenseBySeasonByTeam/:season/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: FantasydefensebyseasonbyteamModel.FantasyDefenseSeasonStatsByTeamParams,
    response: { 200: 'FantasyDefenseSeason' },
    detail: {
      tags: [],
      summary: 'Fantasy Defense Season Stats by Team',
      operationId: 'FantasyDefenseSeasonStatsByTeam',
    },
  })
