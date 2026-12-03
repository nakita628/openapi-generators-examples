import { Elysia } from 'elysia'
import { CreateauthorifnotexistsforModel } from './model'

export const createauthorifnotexistsfor = new Elysia()
  .get('/createAuthorIfNotExistsFor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreateauthorifnotexistsforModel.createAuthorIfNotExistsForUsingGETQuery,
    response: {
      200: CreateauthorifnotexistsforModel.createAuthorIfNotExistsForUsingGETResponse200,
      400: CreateauthorifnotexistsforModel.createAuthorIfNotExistsForUsingGETResponse400,
      401: CreateauthorifnotexistsforModel.createAuthorIfNotExistsForUsingGETResponse401,
      500: CreateauthorifnotexistsforModel.createAuthorIfNotExistsForUsingGETResponse500,
    },
    detail: {
      tags: ['author'],
      summary: 'this functions helps you to map your application author ids to Etherpad author ids',
      operationId: 'createAuthorIfNotExistsForUsingGET',
    },
  })
  .post('/createAuthorIfNotExistsFor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreateauthorifnotexistsforModel.createAuthorIfNotExistsForUsingPOSTQuery,
    response: {
      200: CreateauthorifnotexistsforModel.createAuthorIfNotExistsForUsingPOSTResponse200,
      400: CreateauthorifnotexistsforModel.createAuthorIfNotExistsForUsingPOSTResponse400,
      401: CreateauthorifnotexistsforModel.createAuthorIfNotExistsForUsingPOSTResponse401,
      500: CreateauthorifnotexistsforModel.createAuthorIfNotExistsForUsingPOSTResponse500,
    },
    detail: {
      tags: ['author'],
      summary: 'this functions helps you to map your application author ids to Etherpad author ids',
      operationId: 'createAuthorIfNotExistsForUsingPOST',
    },
  })
