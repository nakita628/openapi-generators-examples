import { Elysia } from 'elysia'
import { CompetitionSchema, RoundSchema, SeasonSchema } from '../../components/schemas'
import { CompetitionsModel } from './model'

export const competitions = new Elysia()
  .model({ Competition: CompetitionSchema, Round: RoundSchema, Season: SeasonSchema })
  .get('/:format/Competitions', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompetitionsModel.CompetitionsLeaguesParams,
    response: { 200: CompetitionsModel.CompetitionsLeaguesResponse200 },
    detail: {
      tags: [],
      summary: 'Competitions (Leagues)',
      description: 'Competitions (Leagues)',
      operationId: 'CompetitionsLeagues',
    },
  })
