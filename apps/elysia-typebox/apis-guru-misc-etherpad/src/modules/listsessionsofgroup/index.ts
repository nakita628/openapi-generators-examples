import { Elysia } from 'elysia'
import { ListsessionsofgroupModel } from './model'

export const listsessionsofgroup = new Elysia()
  .get('/listSessionsOfGroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListsessionsofgroupModel.listSessionsOfGroupUsingGETQuery,
    response: {
      200: ListsessionsofgroupModel.listSessionsOfGroupUsingGETResponse200,
      400: ListsessionsofgroupModel.listSessionsOfGroupUsingGETResponse400,
      401: ListsessionsofgroupModel.listSessionsOfGroupUsingGETResponse401,
      500: ListsessionsofgroupModel.listSessionsOfGroupUsingGETResponse500,
    },
    detail: { tags: ['group'], operationId: 'listSessionsOfGroupUsingGET' },
  })
  .post('/listSessionsOfGroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListsessionsofgroupModel.listSessionsOfGroupUsingPOSTQuery,
    response: {
      200: ListsessionsofgroupModel.listSessionsOfGroupUsingPOSTResponse200,
      400: ListsessionsofgroupModel.listSessionsOfGroupUsingPOSTResponse400,
      401: ListsessionsofgroupModel.listSessionsOfGroupUsingPOSTResponse401,
      500: ListsessionsofgroupModel.listSessionsOfGroupUsingPOSTResponse500,
    },
    detail: { tags: ['group'], operationId: 'listSessionsOfGroupUsingPOST' },
  })
