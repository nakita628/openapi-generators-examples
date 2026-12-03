import { Elysia } from 'elysia'
import { GetpadidModel } from './model'

export const getpadid = new Elysia()
  .get('/getPadID', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetpadidModel.getPadIDUsingGETQuery,
    response: {
      200: GetpadidModel.getPadIDUsingGETResponse200,
      400: GetpadidModel.getPadIDUsingGETResponse400,
      401: GetpadidModel.getPadIDUsingGETResponse401,
      500: GetpadidModel.getPadIDUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'getPadIDUsingGET' },
  })
  .post('/getPadID', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetpadidModel.getPadIDUsingPOSTQuery,
    response: {
      200: GetpadidModel.getPadIDUsingPOSTResponse200,
      400: GetpadidModel.getPadIDUsingPOSTResponse400,
      401: GetpadidModel.getPadIDUsingPOSTResponse401,
      500: GetpadidModel.getPadIDUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'getPadIDUsingPOST' },
  })
