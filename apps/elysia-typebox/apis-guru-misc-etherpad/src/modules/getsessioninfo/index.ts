import { Elysia } from 'elysia'
import { GetsessioninfoModel } from './model'

export const getsessioninfo = new Elysia()
  .get('/getSessionInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetsessioninfoModel.getSessionInfoUsingGETQuery,
    response: {
      200: GetsessioninfoModel.getSessionInfoUsingGETResponse200,
      400: GetsessioninfoModel.getSessionInfoUsingGETResponse400,
      401: GetsessioninfoModel.getSessionInfoUsingGETResponse401,
      500: GetsessioninfoModel.getSessionInfoUsingGETResponse500,
    },
    detail: {
      tags: ['session'],
      summary: 'returns informations about a session',
      operationId: 'getSessionInfoUsingGET',
    },
  })
  .post('/getSessionInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetsessioninfoModel.getSessionInfoUsingPOSTQuery,
    response: {
      200: GetsessioninfoModel.getSessionInfoUsingPOSTResponse200,
      400: GetsessioninfoModel.getSessionInfoUsingPOSTResponse400,
      401: GetsessioninfoModel.getSessionInfoUsingPOSTResponse401,
      500: GetsessioninfoModel.getSessionInfoUsingPOSTResponse500,
    },
    detail: {
      tags: ['session'],
      summary: 'returns informations about a session',
      operationId: 'getSessionInfoUsingPOST',
    },
  })
