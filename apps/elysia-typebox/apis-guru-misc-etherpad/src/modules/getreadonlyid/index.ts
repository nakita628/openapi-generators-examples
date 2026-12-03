import { Elysia } from 'elysia'
import { GetreadonlyidModel } from './model'

export const getreadonlyid = new Elysia()
  .get('/getReadOnlyID', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetreadonlyidModel.getReadOnlyIDUsingGETQuery,
    response: {
      200: GetreadonlyidModel.getReadOnlyIDUsingGETResponse200,
      400: GetreadonlyidModel.getReadOnlyIDUsingGETResponse400,
      401: GetreadonlyidModel.getReadOnlyIDUsingGETResponse401,
      500: GetreadonlyidModel.getReadOnlyIDUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the read only link of a pad',
      operationId: 'getReadOnlyIDUsingGET',
    },
  })
  .post('/getReadOnlyID', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetreadonlyidModel.getReadOnlyIDUsingPOSTQuery,
    response: {
      200: GetreadonlyidModel.getReadOnlyIDUsingPOSTResponse200,
      400: GetreadonlyidModel.getReadOnlyIDUsingPOSTResponse400,
      401: GetreadonlyidModel.getReadOnlyIDUsingPOSTResponse401,
      500: GetreadonlyidModel.getReadOnlyIDUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the read only link of a pad',
      operationId: 'getReadOnlyIDUsingPOST',
    },
  })
