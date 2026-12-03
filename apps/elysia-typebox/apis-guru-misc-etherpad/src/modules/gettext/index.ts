import { Elysia } from 'elysia'
import { GettextModel } from './model'

export const gettext = new Elysia()
  .get('/getText', ({ query }) => { throw new Error('Not implemented') }, {
    query: GettextModel.getTextUsingGETQuery,
    response: {
      200: GettextModel.getTextUsingGETResponse200,
      400: GettextModel.getTextUsingGETResponse400,
      401: GettextModel.getTextUsingGETResponse401,
      500: GettextModel.getTextUsingGETResponse500,
    },
    detail: { tags: ['pad'], summary: 'returns the text of a pad', operationId: 'getTextUsingGET' },
  })
  .post('/getText', ({ query }) => { throw new Error('Not implemented') }, {
    query: GettextModel.getTextUsingPOSTQuery,
    response: {
      200: GettextModel.getTextUsingPOSTResponse200,
      400: GettextModel.getTextUsingPOSTResponse400,
      401: GettextModel.getTextUsingPOSTResponse401,
      500: GettextModel.getTextUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the text of a pad',
      operationId: 'getTextUsingPOST',
    },
  })
