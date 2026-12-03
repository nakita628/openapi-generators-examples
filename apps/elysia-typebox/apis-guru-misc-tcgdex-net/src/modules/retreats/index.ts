import { Elysia, t } from 'elysia'
import { CardResumeSchema, StringEndpointSchema } from '../../components/schemas'
import { RetreatsModel } from './model'

export const retreats = new Elysia()
  .model({ CardResume: CardResumeSchema, StringEndpoint: StringEndpointSchema })
  .get('/retreats', () => { throw new Error('Not implemented') }, {
    response: { 200: RetreatsModel.getRetreatsResponse200 },
    detail: { tags: ['filters'], operationId: 'getRetreats' },
  })
  .get('/retreats/:retreat', ({ params }) => { throw new Error('Not implemented') }, {
    params: RetreatsModel.getRetreatsByRetreatParams,
    response: { 200: 'StringEndpoint', 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getRetreatsByRetreat' },
  })
