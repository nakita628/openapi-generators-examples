import { Elysia } from 'elysia'
import { GetstatsModel } from './model'

export const getstats = new Elysia()
  .get('/getStats', () => { throw new Error('Not implemented') }, {
    response: {
      200: GetstatsModel.getStatsUsingGETResponse200,
      400: GetstatsModel.getStatsUsingGETResponse400,
      401: GetstatsModel.getStatsUsingGETResponse401,
      500: GetstatsModel.getStatsUsingGETResponse500,
    },
    detail: { tags: [], operationId: 'getStatsUsingGET' },
  })
  .post('/getStats', () => { throw new Error('Not implemented') }, {
    response: {
      200: GetstatsModel.getStatsUsingPOSTResponse200,
      400: GetstatsModel.getStatsUsingPOSTResponse400,
      401: GetstatsModel.getStatsUsingPOSTResponse401,
      500: GetstatsModel.getStatsUsingPOSTResponse500,
    },
    detail: { tags: [], operationId: 'getStatsUsingPOST' },
  })
