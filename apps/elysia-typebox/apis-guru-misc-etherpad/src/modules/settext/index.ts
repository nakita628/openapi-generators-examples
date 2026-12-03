import { Elysia } from 'elysia'
import { SettextModel } from './model'

export const settext = new Elysia()
  .get('/setText', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettextModel.setTextUsingGETQuery,
    response: {
      200: SettextModel.setTextUsingGETResponse200,
      400: SettextModel.setTextUsingGETResponse400,
      401: SettextModel.setTextUsingGETResponse401,
      500: SettextModel.setTextUsingGETResponse500,
    },
    detail: { tags: ['pad'], summary: 'sets the text of a pad', operationId: 'setTextUsingGET' },
  })
  .post('/setText', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettextModel.setTextUsingPOSTQuery,
    response: {
      200: SettextModel.setTextUsingPOSTResponse200,
      400: SettextModel.setTextUsingPOSTResponse400,
      401: SettextModel.setTextUsingPOSTResponse401,
      500: SettextModel.setTextUsingPOSTResponse500,
    },
    detail: { tags: ['pad'], summary: 'sets the text of a pad', operationId: 'setTextUsingPOST' },
  })
