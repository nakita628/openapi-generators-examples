import { Elysia } from 'elysia'
import { CreateauthorModel } from './model'

export const createauthor = new Elysia()
  .get('/createAuthor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreateauthorModel.createAuthorUsingGETQuery,
    response: {
      200: CreateauthorModel.createAuthorUsingGETResponse200,
      400: CreateauthorModel.createAuthorUsingGETResponse400,
      401: CreateauthorModel.createAuthorUsingGETResponse401,
      500: CreateauthorModel.createAuthorUsingGETResponse500,
    },
    detail: {
      tags: ['author'],
      summary: 'creates a new author',
      operationId: 'createAuthorUsingGET',
    },
  })
  .post('/createAuthor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreateauthorModel.createAuthorUsingPOSTQuery,
    response: {
      200: CreateauthorModel.createAuthorUsingPOSTResponse200,
      400: CreateauthorModel.createAuthorUsingPOSTResponse400,
      401: CreateauthorModel.createAuthorUsingPOSTResponse401,
      500: CreateauthorModel.createAuthorUsingPOSTResponse500,
    },
    detail: {
      tags: ['author'],
      summary: 'creates a new author',
      operationId: 'createAuthorUsingPOST',
    },
  })
