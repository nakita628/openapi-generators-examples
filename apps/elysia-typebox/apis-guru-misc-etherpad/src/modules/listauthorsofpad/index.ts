import { Elysia } from 'elysia'
import { ListauthorsofpadModel } from './model'

export const listauthorsofpad = new Elysia()
  .get('/listAuthorsOfPad', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListauthorsofpadModel.listAuthorsOfPadUsingGETQuery,
    response: {
      200: ListauthorsofpadModel.listAuthorsOfPadUsingGETResponse200,
      400: ListauthorsofpadModel.listAuthorsOfPadUsingGETResponse400,
      401: ListauthorsofpadModel.listAuthorsOfPadUsingGETResponse401,
      500: ListauthorsofpadModel.listAuthorsOfPadUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns an array of authors who contributed to this pad',
      operationId: 'listAuthorsOfPadUsingGET',
    },
  })
  .post('/listAuthorsOfPad', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListauthorsofpadModel.listAuthorsOfPadUsingPOSTQuery,
    response: {
      200: ListauthorsofpadModel.listAuthorsOfPadUsingPOSTResponse200,
      400: ListauthorsofpadModel.listAuthorsOfPadUsingPOSTResponse400,
      401: ListauthorsofpadModel.listAuthorsOfPadUsingPOSTResponse401,
      500: ListauthorsofpadModel.listAuthorsOfPadUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns an array of authors who contributed to this pad',
      operationId: 'listAuthorsOfPadUsingPOST',
    },
  })
