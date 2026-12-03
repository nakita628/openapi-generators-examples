import { Elysia, t } from 'elysia'
import { PetSchema } from '../../components/schemas'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .model({ Pet: PetSchema })
  .post('/anything/all-param-types/:id/:id2', ({ params, query, headers, cookie, body }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.postAnythingAllParamTypesByIdById2Params,
    query: AnythingModel.postAnythingAllParamTypesByIdById2Query,
    headers: AnythingModel.postAnythingAllParamTypesByIdById2Headers,
    cookie: AnythingModel.postAnythingAllParamTypesByIdById2Cookie,
    body: 'Pet',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Utilizes all available parameter types.',
      operationId: 'postAnythingAllParamTypesByIdById2',
    },
  })
