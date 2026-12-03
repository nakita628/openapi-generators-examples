import { Elysia } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/iconsets/v3/total?since=:since', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TotalsParams,
    response: { 200: ApiModel.TotalsResponse200 },
    detail: { tags: [], summary: 'Totals', operationId: 'Totals' },
  })
  .post('/api/task/web-font/collection', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.FromACollectionBody,
    response: { 200: ApiModel.FromACollectionResponse200 },
    detail: { tags: [], summary: 'From a Collection', operationId: 'From a Collection' },
  })
  .post('/api/task/web-font/icons', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.FromSeparateIconsBody,
    response: { 200: ApiModel.FromSeparateIconsResponse200 },
    detail: { tags: [], summary: 'From Separate Icons', operationId: 'From Separate Icons' },
  })
