import { Elysia } from 'elysia'
import { PaduserscountModel } from './model'

export const paduserscount = new Elysia()
  .get('/padUsersCount', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaduserscountModel.padUsersCountUsingGETQuery,
    response: {
      200: PaduserscountModel.padUsersCountUsingGETResponse200,
      400: PaduserscountModel.padUsersCountUsingGETResponse400,
      401: PaduserscountModel.padUsersCountUsingGETResponse401,
      500: PaduserscountModel.padUsersCountUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the number of user that are currently editing this pad',
      operationId: 'padUsersCountUsingGET',
    },
  })
  .post('/padUsersCount', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaduserscountModel.padUsersCountUsingPOSTQuery,
    response: {
      200: PaduserscountModel.padUsersCountUsingPOSTResponse200,
      400: PaduserscountModel.padUsersCountUsingPOSTResponse400,
      401: PaduserscountModel.padUsersCountUsingPOSTResponse401,
      500: PaduserscountModel.padUsersCountUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the number of user that are currently editing this pad',
      operationId: 'padUsersCountUsingPOST',
    },
  })
