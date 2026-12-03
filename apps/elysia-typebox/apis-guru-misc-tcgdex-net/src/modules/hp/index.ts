import { Elysia, t } from 'elysia'
import { CardResumeSchema, StringEndpointSchema } from '../../components/schemas'
import { HpModel } from './model'

export const hp = new Elysia()
  .model({ CardResume: CardResumeSchema, StringEndpoint: StringEndpointSchema })
  .get('/hp', () => { throw new Error('Not implemented') }, {
    response: { 200: HpModel.getHpResponse200 },
    detail: { tags: ['filters'], operationId: 'getHp' },
  })
  .get('/hp/:hp', ({ params }) => { throw new Error('Not implemented') }, {
    params: HpModel.getHpByHpParams,
    response: { 200: 'StringEndpoint', 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getHpByHp' },
  })
