import { Elysia } from 'elysia'
import { CopypadwithouthistoryModel } from './model'

export const copypadwithouthistory = new Elysia()
  .get('/copyPadWithoutHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: CopypadwithouthistoryModel.copyPadWithoutHistoryUsingGETQuery,
    response: {
      200: CopypadwithouthistoryModel.copyPadWithoutHistoryUsingGETResponse200,
      400: CopypadwithouthistoryModel.copyPadWithoutHistoryUsingGETResponse400,
      401: CopypadwithouthistoryModel.copyPadWithoutHistoryUsingGETResponse401,
      500: CopypadwithouthistoryModel.copyPadWithoutHistoryUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'copyPadWithoutHistoryUsingGET' },
  })
  .post('/copyPadWithoutHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: CopypadwithouthistoryModel.copyPadWithoutHistoryUsingPOSTQuery,
    response: {
      200: CopypadwithouthistoryModel.copyPadWithoutHistoryUsingPOSTResponse200,
      400: CopypadwithouthistoryModel.copyPadWithoutHistoryUsingPOSTResponse400,
      401: CopypadwithouthistoryModel.copyPadWithoutHistoryUsingPOSTResponse401,
      500: CopypadwithouthistoryModel.copyPadWithoutHistoryUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'copyPadWithoutHistoryUsingPOST' },
  })
