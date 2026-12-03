import { Elysia } from 'elysia'
import { CheckDetailSchema, StateSchema } from '../../components/schemas'
import { JsonModel } from './model'

export const json = new Elysia()
  .model({ CheckDetail: CheckDetailSchema, State: StateSchema })
  .get('/json', ({ query }) => { throw new Error('Not implemented') }, {
    query: JsonModel.getJsonQuery,
    response: { 200: 'State' },
    detail: { tags: [], summary: 'Get current status of all checks', operationId: 'getJson' },
  })
