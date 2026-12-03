import { Elysia } from 'elysia'
import { GetsavedrevisionscountModel } from './model'

export const getsavedrevisionscount = new Elysia()
  .get('/getSavedRevisionsCount', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetsavedrevisionscountModel.getSavedRevisionsCountUsingGETQuery,
    response: {
      200: GetsavedrevisionscountModel.getSavedRevisionsCountUsingGETResponse200,
      400: GetsavedrevisionscountModel.getSavedRevisionsCountUsingGETResponse400,
      401: GetsavedrevisionscountModel.getSavedRevisionsCountUsingGETResponse401,
      500: GetsavedrevisionscountModel.getSavedRevisionsCountUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'getSavedRevisionsCountUsingGET' },
  })
  .post('/getSavedRevisionsCount', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetsavedrevisionscountModel.getSavedRevisionsCountUsingPOSTQuery,
    response: {
      200: GetsavedrevisionscountModel.getSavedRevisionsCountUsingPOSTResponse200,
      400: GetsavedrevisionscountModel.getSavedRevisionsCountUsingPOSTResponse400,
      401: GetsavedrevisionscountModel.getSavedRevisionsCountUsingPOSTResponse401,
      500: GetsavedrevisionscountModel.getSavedRevisionsCountUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'getSavedRevisionsCountUsingPOST' },
  })
