import { Elysia } from 'elysia'
import { InjurySchema } from '../../components/schemas'
import { InjuriesbyhistoricalModel } from './model'

export const injuriesbyhistorical = new Elysia()
  .model({ Injury: InjurySchema })
  .get('/:format/InjuriesByHistorical', ({ params }) => { throw new Error('Not implemented') }, {
    params: InjuriesbyhistoricalModel.InjuriesHistoricalParams,
    response: { 200: InjuriesbyhistoricalModel.InjuriesHistoricalResponse200 },
    detail: { tags: [], summary: 'Injuries (Historical)', operationId: 'InjuriesHistorical' },
  })
