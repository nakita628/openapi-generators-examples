import { Elysia, t } from 'elysia'
import { CspsModel } from './model'

export const csps = new Elysia()
  .get('/csps', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['csps'],
      summary: 'Returns a set of comparison shopping pages based on the current params',
      description: 'Returns a set of comparison shopping pages based on the current params',
      operationId: 'getCsps',
    },
  })
  .get('/csps/categories', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: { tags: ['csps'], operationId: 'getCspsCategories' },
  })
  .get('/csps/find', ({ query }) => { throw new Error('Not implemented') }, {
    query: CspsModel.getCspsFindQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['csps'],
      summary: 'Show comparison shopping page',
      description: 'Show comparison shopping page',
      operationId: 'getCspsFind',
    },
  })
  .get('/csps/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CspsModel.getCspsByIdParams,
    response: { default: t.Void() },
    detail: { tags: ['csps'], operationId: 'getCspsById' },
  })
