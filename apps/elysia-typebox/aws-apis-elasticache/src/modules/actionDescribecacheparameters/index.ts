import { Elysia, t } from 'elysia'
import { ActionDescribecacheparametersModel } from './model'

export const actionDescribecacheparameters = new Elysia()
  .get('/#Action=DescribeCacheParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecacheparametersModel.GET_DescribeCacheParametersQuery,
    headers: ActionDescribecacheparametersModel.GET_DescribeCacheParametersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the detailed parameter list for a particular cache parameter group.',
      operationId: 'GET_DescribeCacheParameters',
    },
  })
  .post('/#Action=DescribeCacheParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribecacheparametersModel.POST_DescribeCacheParametersQuery,
    headers: ActionDescribecacheparametersModel.POST_DescribeCacheParametersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the detailed parameter list for a particular cache parameter group.',
      operationId: 'POST_DescribeCacheParameters',
    },
  })
