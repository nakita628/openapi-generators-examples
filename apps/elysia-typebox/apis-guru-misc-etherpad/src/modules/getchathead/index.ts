import { Elysia } from 'elysia'
import { GetchatheadModel } from './model'

export const getchathead = new Elysia()
  .get('/getChatHead', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetchatheadModel.getChatHeadUsingGETQuery,
    response: {
      200: GetchatheadModel.getChatHeadUsingGETResponse200,
      400: GetchatheadModel.getChatHeadUsingGETResponse400,
      401: GetchatheadModel.getChatHeadUsingGETResponse401,
      500: GetchatheadModel.getChatHeadUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the chatHead (chat-message) of the pad',
      operationId: 'getChatHeadUsingGET',
    },
  })
  .post('/getChatHead', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetchatheadModel.getChatHeadUsingPOSTQuery,
    response: {
      200: GetchatheadModel.getChatHeadUsingPOSTResponse200,
      400: GetchatheadModel.getChatHeadUsingPOSTResponse400,
      401: GetchatheadModel.getChatHeadUsingPOSTResponse401,
      500: GetchatheadModel.getChatHeadUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the chatHead (chat-message) of the pad',
      operationId: 'getChatHeadUsingPOST',
    },
  })
