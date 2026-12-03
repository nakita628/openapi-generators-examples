import { Elysia } from 'elysia'
import { InjurySchema } from '../../components/schemas'
import { InjuriesModel } from './model'

export const injuries = new Elysia()
  .model({ Injury: InjurySchema })
  .get('/:format/Injuries/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: InjuriesModel.InjuriesParams,
    response: { 200: InjuriesModel.InjuriesResponse200 },
    detail: { tags: [], summary: 'Injuries', operationId: 'Injuries' },
  })
  .get('/:format/Injuries/:season/:week/:team', ({ params }) => { throw new Error('Not implemented') }, {
    params: InjuriesModel.InjuriesByTeamParams,
    response: { 200: InjuriesModel.InjuriesByTeamResponse200 },
    detail: { tags: [], summary: 'Injuries by Team', operationId: 'InjuriesByTeam' },
  })
