import { Elysia } from 'elysia'
import { CModel } from './model'

export const c = new Elysia().get('/c/:id/show.json', ({ params }) => { throw new Error('Not implemented') }, {
  params: CModel.getCategoryParams,
  response: { 200: CModel.getCategoryResponse200 },
  detail: { tags: ['Categories'], summary: 'Show category', operationId: 'getCategory' },
})
