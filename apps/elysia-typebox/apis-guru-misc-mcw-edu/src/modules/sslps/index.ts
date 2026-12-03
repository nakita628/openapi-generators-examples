import { Elysia, t } from 'elysia'
import { SslpsModel } from './model'

export const sslps = new Elysia().get(
  '/sslps/mapped/:chr/:start/:stop/:mapKey',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: SslpsModel.getMappedSSLPByPositionUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SSLP'],
      summary: 'Returns a list SSLP for given position and assembly map',
      operationId: 'getMappedSSLPByPositionUsingGET',
    },
  },
)
