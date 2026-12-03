import { Elysia } from 'elysia'
import { SendclientsmessageModel } from './model'

export const sendclientsmessage = new Elysia()
  .get('/sendClientsMessage', ({ query }) => { throw new Error('Not implemented') }, {
    query: SendclientsmessageModel.sendClientsMessageUsingGETQuery,
    response: {
      200: SendclientsmessageModel.sendClientsMessageUsingGETResponse200,
      400: SendclientsmessageModel.sendClientsMessageUsingGETResponse400,
      401: SendclientsmessageModel.sendClientsMessageUsingGETResponse401,
      500: SendclientsmessageModel.sendClientsMessageUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'sends a custom message of type msg to the pad',
      operationId: 'sendClientsMessageUsingGET',
    },
  })
  .post('/sendClientsMessage', ({ query }) => { throw new Error('Not implemented') }, {
    query: SendclientsmessageModel.sendClientsMessageUsingPOSTQuery,
    response: {
      200: SendclientsmessageModel.sendClientsMessageUsingPOSTResponse200,
      400: SendclientsmessageModel.sendClientsMessageUsingPOSTResponse400,
      401: SendclientsmessageModel.sendClientsMessageUsingPOSTResponse401,
      500: SendclientsmessageModel.sendClientsMessageUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'sends a custom message of type msg to the pad',
      operationId: 'sendClientsMessageUsingPOST',
    },
  })
