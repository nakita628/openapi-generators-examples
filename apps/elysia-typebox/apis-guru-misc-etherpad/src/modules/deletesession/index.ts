import { Elysia } from 'elysia'
import { DeletesessionModel } from './model'

export const deletesession = new Elysia()
  .get('/deleteSession', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeletesessionModel.deleteSessionUsingGETQuery,
    response: {
      200: DeletesessionModel.deleteSessionUsingGETResponse200,
      400: DeletesessionModel.deleteSessionUsingGETResponse400,
      401: DeletesessionModel.deleteSessionUsingGETResponse401,
      500: DeletesessionModel.deleteSessionUsingGETResponse500,
    },
    detail: {
      tags: ['session'],
      summary: 'deletes a session',
      operationId: 'deleteSessionUsingGET',
    },
  })
  .post('/deleteSession', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeletesessionModel.deleteSessionUsingPOSTQuery,
    response: {
      200: DeletesessionModel.deleteSessionUsingPOSTResponse200,
      400: DeletesessionModel.deleteSessionUsingPOSTResponse400,
      401: DeletesessionModel.deleteSessionUsingPOSTResponse401,
      500: DeletesessionModel.deleteSessionUsingPOSTResponse500,
    },
    detail: {
      tags: ['session'],
      summary: 'deletes a session',
      operationId: 'deleteSessionUsingPOST',
    },
  })
