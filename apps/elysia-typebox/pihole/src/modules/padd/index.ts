import { Elysia } from 'elysia'
import { PaddModel } from './model'

export const padd = new Elysia().get('/padd', ({ query }) => { throw new Error('Not implemented') }, {
  query: PaddModel.get_paddQuery,
  response: { 200: PaddModel.get_paddResponse200, 401: PaddModel.get_paddResponse401 },
  detail: { tags: ['PADD'], summary: 'Get summarized data for PADD', operationId: 'get_padd' },
})
