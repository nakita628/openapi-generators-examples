import { Elysia } from 'elysia'
import { CopypadModel } from './model'

export const copypad = new Elysia()
  .get('/copyPad', ({ query }) => { throw new Error('Not implemented') }, {
    query: CopypadModel.copyPadUsingGETQuery,
    response: {
      200: CopypadModel.copyPadUsingGETResponse200,
      400: CopypadModel.copyPadUsingGETResponse400,
      401: CopypadModel.copyPadUsingGETResponse401,
      500: CopypadModel.copyPadUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'copyPadUsingGET' },
  })
  .post('/copyPad', ({ query }) => { throw new Error('Not implemented') }, {
    query: CopypadModel.copyPadUsingPOSTQuery,
    response: {
      200: CopypadModel.copyPadUsingPOSTResponse200,
      400: CopypadModel.copyPadUsingPOSTResponse400,
      401: CopypadModel.copyPadUsingPOSTResponse401,
      500: CopypadModel.copyPadUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'copyPadUsingPOST' },
  })
