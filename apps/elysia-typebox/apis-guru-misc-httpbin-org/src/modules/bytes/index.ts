import { Elysia, t } from 'elysia'
import { BytesModel } from './model'

export const bytes = new Elysia().get('/bytes/:n', ({ params }) => { throw new Error('Not implemented') }, {
  params: BytesModel.getBytesByNParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['Dynamic data'],
    summary: 'Returns n random bytes generated with given seed',
    operationId: 'getBytesByN',
  },
})
