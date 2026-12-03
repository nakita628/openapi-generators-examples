import { Elysia } from 'elysia'
import { InjurySchema } from '../../components/schemas'
import { InjuriesModel } from './model'

export const injuries = new Elysia()
  .model({ Injury: InjurySchema })
  .get('/:format/Injuries', ({ params }) => { throw new Error('Not implemented') }, {
    params: InjuriesModel.InjuriesParams,
    response: { 200: InjuriesModel.InjuriesResponse200 },
    detail: { tags: [], summary: 'Injuries', operationId: 'Injuries' },
  })
