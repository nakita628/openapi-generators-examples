import { Elysia } from 'elysia'
import { ListpadsModel } from './model'

export const listpads = new Elysia()
  .get('/listPads', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListpadsModel.listPadsUsingGETQuery,
    response: {
      200: ListpadsModel.listPadsUsingGETResponse200,
      400: ListpadsModel.listPadsUsingGETResponse400,
      401: ListpadsModel.listPadsUsingGETResponse401,
      500: ListpadsModel.listPadsUsingGETResponse500,
    },
    detail: {
      tags: ['group'],
      summary: 'returns all pads of this group',
      operationId: 'listPadsUsingGET',
    },
  })
  .post('/listPads', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListpadsModel.listPadsUsingPOSTQuery,
    response: {
      200: ListpadsModel.listPadsUsingPOSTResponse200,
      400: ListpadsModel.listPadsUsingPOSTResponse400,
      401: ListpadsModel.listPadsUsingPOSTResponse401,
      500: ListpadsModel.listPadsUsingPOSTResponse500,
    },
    detail: {
      tags: ['group'],
      summary: 'returns all pads of this group',
      operationId: 'listPadsUsingPOST',
    },
  })
