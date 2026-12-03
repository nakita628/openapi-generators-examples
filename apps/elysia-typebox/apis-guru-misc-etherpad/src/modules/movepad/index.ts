import { Elysia } from 'elysia'
import { MovepadModel } from './model'

export const movepad = new Elysia()
  .get('/movePad', ({ query }) => { throw new Error('Not implemented') }, {
    query: MovepadModel.movePadUsingGETQuery,
    response: {
      200: MovepadModel.movePadUsingGETResponse200,
      400: MovepadModel.movePadUsingGETResponse400,
      401: MovepadModel.movePadUsingGETResponse401,
      500: MovepadModel.movePadUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'movePadUsingGET' },
  })
  .post('/movePad', ({ query }) => { throw new Error('Not implemented') }, {
    query: MovepadModel.movePadUsingPOSTQuery,
    response: {
      200: MovepadModel.movePadUsingPOSTResponse200,
      400: MovepadModel.movePadUsingPOSTResponse400,
      401: MovepadModel.movePadUsingPOSTResponse401,
      500: MovepadModel.movePadUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'movePadUsingPOST' },
  })
