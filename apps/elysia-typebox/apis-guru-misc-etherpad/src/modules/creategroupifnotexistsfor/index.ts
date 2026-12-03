import { Elysia } from 'elysia'
import { CreategroupifnotexistsforModel } from './model'

export const creategroupifnotexistsfor = new Elysia()
  .get('/createGroupIfNotExistsFor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreategroupifnotexistsforModel.createGroupIfNotExistsForUsingGETQuery,
    response: {
      200: CreategroupifnotexistsforModel.createGroupIfNotExistsForUsingGETResponse200,
      400: CreategroupifnotexistsforModel.createGroupIfNotExistsForUsingGETResponse400,
      401: CreategroupifnotexistsforModel.createGroupIfNotExistsForUsingGETResponse401,
      500: CreategroupifnotexistsforModel.createGroupIfNotExistsForUsingGETResponse500,
    },
    detail: {
      tags: ['group'],
      summary: 'this functions helps you to map your application group ids to Etherpad group ids',
      operationId: 'createGroupIfNotExistsForUsingGET',
    },
  })
  .post('/createGroupIfNotExistsFor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreategroupifnotexistsforModel.createGroupIfNotExistsForUsingPOSTQuery,
    response: {
      200: CreategroupifnotexistsforModel.createGroupIfNotExistsForUsingPOSTResponse200,
      400: CreategroupifnotexistsforModel.createGroupIfNotExistsForUsingPOSTResponse400,
      401: CreategroupifnotexistsforModel.createGroupIfNotExistsForUsingPOSTResponse401,
      500: CreategroupifnotexistsforModel.createGroupIfNotExistsForUsingPOSTResponse500,
    },
    detail: {
      tags: ['group'],
      summary: 'this functions helps you to map your application group ids to Etherpad group ids',
      operationId: 'createGroupIfNotExistsForUsingPOST',
    },
  })
