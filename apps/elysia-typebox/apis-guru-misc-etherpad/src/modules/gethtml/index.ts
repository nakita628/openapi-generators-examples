import { Elysia } from 'elysia'
import { GethtmlModel } from './model'

export const gethtml = new Elysia()
  .get('/getHTML', ({ query }) => { throw new Error('Not implemented') }, {
    query: GethtmlModel.getHTMLUsingGETQuery,
    response: {
      200: GethtmlModel.getHTMLUsingGETResponse200,
      400: GethtmlModel.getHTMLUsingGETResponse400,
      401: GethtmlModel.getHTMLUsingGETResponse401,
      500: GethtmlModel.getHTMLUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the text of a pad formatted as HTML',
      operationId: 'getHTMLUsingGET',
    },
  })
  .post('/getHTML', ({ query }) => { throw new Error('Not implemented') }, {
    query: GethtmlModel.getHTMLUsingPOSTQuery,
    response: {
      200: GethtmlModel.getHTMLUsingPOSTResponse200,
      400: GethtmlModel.getHTMLUsingPOSTResponse400,
      401: GethtmlModel.getHTMLUsingPOSTResponse401,
      500: GethtmlModel.getHTMLUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the text of a pad formatted as HTML',
      operationId: 'getHTMLUsingPOST',
    },
  })
