import { Elysia } from 'elysia'
import { ListpadsofauthorModel } from './model'

export const listpadsofauthor = new Elysia()
  .get('/listPadsOfAuthor', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListpadsofauthorModel.listPadsOfAuthorUsingGETQuery,
    response: {
      200: ListpadsofauthorModel.listPadsOfAuthorUsingGETResponse200,
      400: ListpadsofauthorModel.listPadsOfAuthorUsingGETResponse400,
      401: ListpadsofauthorModel.listPadsOfAuthorUsingGETResponse401,
      500: ListpadsofauthorModel.listPadsOfAuthorUsingGETResponse500,
    },
    detail: {
      tags: ['author'],
      summary: 'returns an array of all pads this author contributed to',
      operationId: 'listPadsOfAuthorUsingGET',
    },
  })
  .post('/listPadsOfAuthor', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListpadsofauthorModel.listPadsOfAuthorUsingPOSTQuery,
    response: {
      200: ListpadsofauthorModel.listPadsOfAuthorUsingPOSTResponse200,
      400: ListpadsofauthorModel.listPadsOfAuthorUsingPOSTResponse400,
      401: ListpadsofauthorModel.listPadsOfAuthorUsingPOSTResponse401,
      500: ListpadsofauthorModel.listPadsOfAuthorUsingPOSTResponse500,
    },
    detail: {
      tags: ['author'],
      summary: 'returns an array of all pads this author contributed to',
      operationId: 'listPadsOfAuthorUsingPOST',
    },
  })
