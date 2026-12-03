import { Elysia } from 'elysia'
import { CommonTaskIdSchema } from '../../components/schemas'
import { OpenModel } from './model'

export const open = new Elysia()
  .model({ CommonTaskId: CommonTaskIdSchema })
  .post('/:alias/_open', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OpenModel.indicesOpen0Params,
    query: OpenModel.indicesOpen0Query,
    response: { 200: OpenModel.indicesOpen0Response200 },
    detail: { tags: [], description: 'Opens an index.', operationId: 'indices.open.0' },
  })
