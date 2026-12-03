import { Elysia } from 'elysia'
import { PadusersModel } from './model'

export const padusers = new Elysia()
  .get('/padUsers', ({ query }) => { throw new Error('Not implemented') }, {
    query: PadusersModel.padUsersUsingGETQuery,
    response: {
      200: PadusersModel.padUsersUsingGETResponse200,
      400: PadusersModel.padUsersUsingGETResponse400,
      401: PadusersModel.padUsersUsingGETResponse401,
      500: PadusersModel.padUsersUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the list of users that are currently editing this pad',
      operationId: 'padUsersUsingGET',
    },
  })
  .post('/padUsers', ({ query }) => { throw new Error('Not implemented') }, {
    query: PadusersModel.padUsersUsingPOSTQuery,
    response: {
      200: PadusersModel.padUsersUsingPOSTResponse200,
      400: PadusersModel.padUsersUsingPOSTResponse400,
      401: PadusersModel.padUsersUsingPOSTResponse401,
      500: PadusersModel.padUsersUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns the list of users that are currently editing this pad',
      operationId: 'padUsersUsingPOST',
    },
  })
