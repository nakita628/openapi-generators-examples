import { Elysia, t } from 'elysia'
import { CardResumeSchema } from '../../components/schemas'
import { TypesModel } from './model'

export const types = new Elysia()
  .model({ CardResume: CardResumeSchema })
  .get('/types', () => { throw new Error('Not implemented') }, {
    response: { 200: TypesModel.getTypesResponse200 },
    detail: { tags: ['filters'], operationId: 'getTypes' },
  })
  .get('/types/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: TypesModel.getTypesByTypeParams,
    response: { 200: TypesModel.getTypesByTypeResponse200, 404: t.Void() },
    detail: { tags: ['filters'], operationId: 'getTypesByType' },
  })
