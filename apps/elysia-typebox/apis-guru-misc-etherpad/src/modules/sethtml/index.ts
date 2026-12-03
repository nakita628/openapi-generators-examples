import { Elysia } from 'elysia'
import { SethtmlModel } from './model'

export const sethtml = new Elysia()
  .get('/setHTML', ({ query }) => { throw new Error('Not implemented') }, {
    query: SethtmlModel.setHTMLUsingGETQuery,
    response: {
      200: SethtmlModel.setHTMLUsingGETResponse200,
      400: SethtmlModel.setHTMLUsingGETResponse400,
      401: SethtmlModel.setHTMLUsingGETResponse401,
      500: SethtmlModel.setHTMLUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'sets the text of a pad with HTML',
      operationId: 'setHTMLUsingGET',
    },
  })
  .post('/setHTML', ({ query }) => { throw new Error('Not implemented') }, {
    query: SethtmlModel.setHTMLUsingPOSTQuery,
    response: {
      200: SethtmlModel.setHTMLUsingPOSTResponse200,
      400: SethtmlModel.setHTMLUsingPOSTResponse400,
      401: SethtmlModel.setHTMLUsingPOSTResponse401,
      500: SethtmlModel.setHTMLUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'sets the text of a pad with HTML',
      operationId: 'setHTMLUsingPOST',
    },
  })
