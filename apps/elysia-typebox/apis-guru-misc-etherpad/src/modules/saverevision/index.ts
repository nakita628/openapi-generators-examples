import { Elysia } from 'elysia'
import { SaverevisionModel } from './model'

export const saverevision = new Elysia()
  .get('/saveRevision', ({ query }) => { throw new Error('Not implemented') }, {
    query: SaverevisionModel.saveRevisionUsingGETQuery,
    response: {
      200: SaverevisionModel.saveRevisionUsingGETResponse200,
      400: SaverevisionModel.saveRevisionUsingGETResponse400,
      401: SaverevisionModel.saveRevisionUsingGETResponse401,
      500: SaverevisionModel.saveRevisionUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'saveRevisionUsingGET' },
  })
  .post('/saveRevision', ({ query }) => { throw new Error('Not implemented') }, {
    query: SaverevisionModel.saveRevisionUsingPOSTQuery,
    response: {
      200: SaverevisionModel.saveRevisionUsingPOSTResponse200,
      400: SaverevisionModel.saveRevisionUsingPOSTResponse400,
      401: SaverevisionModel.saveRevisionUsingPOSTResponse401,
      500: SaverevisionModel.saveRevisionUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'saveRevisionUsingPOST' },
  })
