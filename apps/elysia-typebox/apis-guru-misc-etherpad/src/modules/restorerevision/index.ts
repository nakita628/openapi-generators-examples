import { Elysia } from 'elysia'
import { RestorerevisionModel } from './model'

export const restorerevision = new Elysia()
  .get('/restoreRevision', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestorerevisionModel.restoreRevisionUsingGETQuery,
    response: {
      200: RestorerevisionModel.restoreRevisionUsingGETResponse200,
      400: RestorerevisionModel.restoreRevisionUsingGETResponse400,
      401: RestorerevisionModel.restoreRevisionUsingGETResponse401,
      500: RestorerevisionModel.restoreRevisionUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'restoreRevisionUsingGET' },
  })
  .post('/restoreRevision', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestorerevisionModel.restoreRevisionUsingPOSTQuery,
    response: {
      200: RestorerevisionModel.restoreRevisionUsingPOSTResponse200,
      400: RestorerevisionModel.restoreRevisionUsingPOSTResponse400,
      401: RestorerevisionModel.restoreRevisionUsingPOSTResponse401,
      500: RestorerevisionModel.restoreRevisionUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'restoreRevisionUsingPOST' },
  })
