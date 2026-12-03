import { Elysia } from 'elysia'
import { AppendchatmessageModel } from './model'

export const appendchatmessage = new Elysia()
  .get('/appendChatMessage', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppendchatmessageModel.appendChatMessageUsingGETQuery,
    response: {
      200: AppendchatmessageModel.appendChatMessageUsingGETResponse200,
      400: AppendchatmessageModel.appendChatMessageUsingGETResponse400,
      401: AppendchatmessageModel.appendChatMessageUsingGETResponse401,
      500: AppendchatmessageModel.appendChatMessageUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'appends a chat message',
      operationId: 'appendChatMessageUsingGET',
    },
  })
  .post('/appendChatMessage', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppendchatmessageModel.appendChatMessageUsingPOSTQuery,
    response: {
      200: AppendchatmessageModel.appendChatMessageUsingPOSTResponse200,
      400: AppendchatmessageModel.appendChatMessageUsingPOSTResponse400,
      401: AppendchatmessageModel.appendChatMessageUsingPOSTResponse401,
      500: AppendchatmessageModel.appendChatMessageUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'appends a chat message',
      operationId: 'appendChatMessageUsingPOST',
    },
  })
