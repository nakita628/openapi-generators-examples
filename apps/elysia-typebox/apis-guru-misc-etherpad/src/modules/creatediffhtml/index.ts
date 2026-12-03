import { Elysia } from 'elysia'
import { CreatediffhtmlModel } from './model'

export const creatediffhtml = new Elysia()
  .get('/createDiffHTML', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreatediffhtmlModel.createDiffHTMLUsingGETQuery,
    response: {
      200: CreatediffhtmlModel.createDiffHTMLUsingGETResponse200,
      400: CreatediffhtmlModel.createDiffHTMLUsingGETResponse400,
      401: CreatediffhtmlModel.createDiffHTMLUsingGETResponse401,
      500: CreatediffhtmlModel.createDiffHTMLUsingGETResponse500,
    },
    detail: { tags: ['pad'], operationId: 'createDiffHTMLUsingGET' },
  })
  .post('/createDiffHTML', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreatediffhtmlModel.createDiffHTMLUsingPOSTQuery,
    response: {
      200: CreatediffhtmlModel.createDiffHTMLUsingPOSTResponse200,
      400: CreatediffhtmlModel.createDiffHTMLUsingPOSTResponse400,
      401: CreatediffhtmlModel.createDiffHTMLUsingPOSTResponse401,
      500: CreatediffhtmlModel.createDiffHTMLUsingPOSTResponse500,
    },
    detail: { tags: ['pad'], operationId: 'createDiffHTMLUsingPOST' },
  })
