import { Elysia } from 'elysia'
import { GetchathistoryModel } from './model'

export const getchathistory = new Elysia()
  .get('/getChatHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetchathistoryModel.getChatHistoryUsingGETQuery,
    response: {
      200: GetchathistoryModel.getChatHistoryUsingGETResponse200,
      400: GetchathistoryModel.getChatHistoryUsingGETResponse400,
      401: GetchathistoryModel.getChatHistoryUsingGETResponse401,
      500: GetchathistoryModel.getChatHistoryUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the chat history',
      operationId: 'getChatHistoryUsingGET',
    },
  })
  .post('/getChatHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetchathistoryModel.getChatHistoryUsingPOSTQuery,
    response: {
      200: GetchathistoryModel.getChatHistoryUsingPOSTResponse200,
      400: GetchathistoryModel.getChatHistoryUsingPOSTResponse400,
      401: GetchathistoryModel.getChatHistoryUsingPOSTResponse401,
      500: GetchathistoryModel.getChatHistoryUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the chat history',
      operationId: 'getChatHistoryUsingPOST',
    },
  })
