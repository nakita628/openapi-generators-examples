import { Elysia } from 'elysia'
import { GetauthornameModel } from './model'

export const getauthorname = new Elysia()
  .get('/getAuthorName', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetauthornameModel.getAuthorNameUsingGETQuery,
    response: {
      200: GetauthornameModel.getAuthorNameUsingGETResponse200,
      400: GetauthornameModel.getAuthorNameUsingGETResponse400,
      401: GetauthornameModel.getAuthorNameUsingGETResponse401,
      500: GetauthornameModel.getAuthorNameUsingGETResponse500,
    },
    detail: {
      tags: ['author'],
      summary: 'Returns the Author Name of the author',
      operationId: 'getAuthorNameUsingGET',
    },
  })
  .post('/getAuthorName', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetauthornameModel.getAuthorNameUsingPOSTQuery,
    response: {
      200: GetauthornameModel.getAuthorNameUsingPOSTResponse200,
      400: GetauthornameModel.getAuthorNameUsingPOSTResponse400,
      401: GetauthornameModel.getAuthorNameUsingPOSTResponse401,
      500: GetauthornameModel.getAuthorNameUsingPOSTResponse500,
    },
    detail: {
      tags: ['author'],
      summary: 'Returns the Author Name of the author',
      operationId: 'getAuthorNameUsingPOST',
    },
  })
