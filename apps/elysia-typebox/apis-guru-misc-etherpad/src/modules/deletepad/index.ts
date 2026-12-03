import { Elysia } from 'elysia'
import { DeletepadModel } from './model'

export const deletepad = new Elysia()
  .get('/deletePad', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeletepadModel.deletePadUsingGETQuery,
    response: {
      200: DeletepadModel.deletePadUsingGETResponse200,
      400: DeletepadModel.deletePadUsingGETResponse400,
      401: DeletepadModel.deletePadUsingGETResponse401,
      500: DeletepadModel.deletePadUsingGETResponse500,
    },
    detail: { tags: ['pad'], summary: 'deletes a pad', operationId: 'deletePadUsingGET' },
  })
  .post('/deletePad', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeletepadModel.deletePadUsingPOSTQuery,
    response: {
      200: DeletepadModel.deletePadUsingPOSTResponse200,
      400: DeletepadModel.deletePadUsingPOSTResponse400,
      401: DeletepadModel.deletePadUsingPOSTResponse401,
      500: DeletepadModel.deletePadUsingPOSTResponse500,
    },
    detail: { tags: ['pad'], summary: 'deletes a pad', operationId: 'deletePadUsingPOST' },
  })
