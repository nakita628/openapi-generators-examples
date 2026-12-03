import { Elysia, t } from 'elysia'
import { TeamTalentSchema } from '../../components/schemas'
import { TalentModel } from './model'

export const talent = new Elysia()
  .model({ TeamTalent: TeamTalentSchema })
  .get('/talent', ({ query }) => { throw new Error('Not implemented') }, {
    query: TalentModel.getTalentQuery,
    response: { 200: TalentModel.getTalentResponse200, 400: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Team talent composite rankings',
      description: 'Team talent composite',
      operationId: 'getTalent',
    },
  })
