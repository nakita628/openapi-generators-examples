import { Elysia } from 'elysia'
import { ListsavedrevisionsModel } from './model'

export const listsavedrevisions = new Elysia()
  .get('/listSavedRevisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListsavedrevisionsModel.listSavedRevisionsUsingGETQuery,
    response: {
      200: ListsavedrevisionsModel.listSavedRevisionsUsingGETResponse200,
      400: ListsavedrevisionsModel.listSavedRevisionsUsingGETResponse400,
      401: ListsavedrevisionsModel.listSavedRevisionsUsingGETResponse401,
      500: ListsavedrevisionsModel.listSavedRevisionsUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'listSavedRevisionsUsingGET' },
  })
  .post('/listSavedRevisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListsavedrevisionsModel.listSavedRevisionsUsingPOSTQuery,
    response: {
      200: ListsavedrevisionsModel.listSavedRevisionsUsingPOSTResponse200,
      400: ListsavedrevisionsModel.listSavedRevisionsUsingPOSTResponse400,
      401: ListsavedrevisionsModel.listSavedRevisionsUsingPOSTResponse401,
      500: ListsavedrevisionsModel.listSavedRevisionsUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'listSavedRevisionsUsingPOST' },
  })
