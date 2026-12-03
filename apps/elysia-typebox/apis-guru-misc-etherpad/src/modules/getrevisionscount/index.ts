import { Elysia } from 'elysia'
import { GetrevisionscountModel } from './model'

export const getrevisionscount = new Elysia()
  .get('/getRevisionsCount', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetrevisionscountModel.getRevisionsCountUsingGETQuery,
    response: {
      200: GetrevisionscountModel.getRevisionsCountUsingGETResponse200,
      400: GetrevisionscountModel.getRevisionsCountUsingGETResponse400,
      401: GetrevisionscountModel.getRevisionsCountUsingGETResponse401,
      500: GetrevisionscountModel.getRevisionsCountUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the number of revisions of this pad',
      operationId: 'getRevisionsCountUsingGET',
    },
  })
  .post('/getRevisionsCount', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetrevisionscountModel.getRevisionsCountUsingPOSTQuery,
    response: {
      200: GetrevisionscountModel.getRevisionsCountUsingPOSTResponse200,
      400: GetrevisionscountModel.getRevisionsCountUsingPOSTResponse400,
      401: GetrevisionscountModel.getRevisionsCountUsingPOSTResponse401,
      500: GetrevisionscountModel.getRevisionsCountUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the number of revisions of this pad',
      operationId: 'getRevisionsCountUsingPOST',
    },
  })
