import { Elysia } from 'elysia'
import { ListsessionsofauthorModel } from './model'

export const listsessionsofauthor = new Elysia()
  .get('/listSessionsOfAuthor', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListsessionsofauthorModel.listSessionsOfAuthorUsingGETQuery,
    response: {
      200: ListsessionsofauthorModel.listSessionsOfAuthorUsingGETResponse200,
      400: ListsessionsofauthorModel.listSessionsOfAuthorUsingGETResponse400,
      401: ListsessionsofauthorModel.listSessionsOfAuthorUsingGETResponse401,
      500: ListsessionsofauthorModel.listSessionsOfAuthorUsingGETResponse500,
    },
    detail: {
      tags: ['author'],
      summary: 'returns all sessions of an author',
      operationId: 'listSessionsOfAuthorUsingGET',
    },
  })
  .post('/listSessionsOfAuthor', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListsessionsofauthorModel.listSessionsOfAuthorUsingPOSTQuery,
    response: {
      200: ListsessionsofauthorModel.listSessionsOfAuthorUsingPOSTResponse200,
      400: ListsessionsofauthorModel.listSessionsOfAuthorUsingPOSTResponse400,
      401: ListsessionsofauthorModel.listSessionsOfAuthorUsingPOSTResponse401,
      500: ListsessionsofauthorModel.listSessionsOfAuthorUsingPOSTResponse500,
    },
    detail: {
      tags: ['author'],
      summary: 'returns all sessions of an author',
      operationId: 'listSessionsOfAuthorUsingPOST',
    },
  })
