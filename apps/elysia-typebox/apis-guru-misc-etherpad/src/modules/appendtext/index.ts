import { Elysia } from 'elysia'
import { AppendtextModel } from './model'

export const appendtext = new Elysia()
  .get('/appendText', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppendtextModel.appendTextUsingGETQuery,
    response: {
      200: AppendtextModel.appendTextUsingGETResponse200,
      400: AppendtextModel.appendTextUsingGETResponse400,
      401: AppendtextModel.appendTextUsingGETResponse401,
      500: AppendtextModel.appendTextUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'appendTextUsingGET' },
  })
  .post('/appendText', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppendtextModel.appendTextUsingPOSTQuery,
    response: {
      200: AppendtextModel.appendTextUsingPOSTResponse200,
      400: AppendtextModel.appendTextUsingPOSTResponse400,
      401: AppendtextModel.appendTextUsingPOSTResponse401,
      500: AppendtextModel.appendTextUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'appendTextUsingPOST' },
  })
