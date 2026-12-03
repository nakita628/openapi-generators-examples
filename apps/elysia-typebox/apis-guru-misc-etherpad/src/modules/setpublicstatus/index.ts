import { Elysia } from 'elysia'
import { SetpublicstatusModel } from './model'

export const setpublicstatus = new Elysia()
  .get('/setPublicStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetpublicstatusModel.setPublicStatusUsingGETQuery,
    response: {
      200: SetpublicstatusModel.setPublicStatusUsingGETResponse200,
      400: SetpublicstatusModel.setPublicStatusUsingGETResponse400,
      401: SetpublicstatusModel.setPublicStatusUsingGETResponse401,
      500: SetpublicstatusModel.setPublicStatusUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'sets a boolean for the public status of a pad',
      operationId: 'setPublicStatusUsingGET',
    },
  })
  .post('/setPublicStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetpublicstatusModel.setPublicStatusUsingPOSTQuery,
    response: {
      200: SetpublicstatusModel.setPublicStatusUsingPOSTResponse200,
      400: SetpublicstatusModel.setPublicStatusUsingPOSTResponse400,
      401: SetpublicstatusModel.setPublicStatusUsingPOSTResponse401,
      500: SetpublicstatusModel.setPublicStatusUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'sets a boolean for the public status of a pad',
      operationId: 'setPublicStatusUsingPOST',
    },
  })
