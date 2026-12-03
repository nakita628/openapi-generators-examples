import { Elysia } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia().get('/status', () => { throw new Error('Not implemented') }, {
  response: { 200: StatusModel.getStatusResponse200 },
  detail: { tags: ['metadata'], summary: 'Get the status of the API', operationId: 'getStatus' },
})
