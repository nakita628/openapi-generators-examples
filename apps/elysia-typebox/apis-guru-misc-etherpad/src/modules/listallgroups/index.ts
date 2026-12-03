import { Elysia } from 'elysia'
import { ListallgroupsModel } from './model'

export const listallgroups = new Elysia()
  .get('/listAllGroups', () => { throw new Error('Not implemented') }, {
    response: {
      200: ListallgroupsModel.listAllGroupsUsingGETResponse200,
      400: ListallgroupsModel.listAllGroupsUsingGETResponse400,
      401: ListallgroupsModel.listAllGroupsUsingGETResponse401,
      500: ListallgroupsModel.listAllGroupsUsingGETResponse500,
    },
    detail: { tags: ['group'], operationId: 'listAllGroupsUsingGET' },
  })
  .post('/listAllGroups', () => { throw new Error('Not implemented') }, {
    response: {
      200: ListallgroupsModel.listAllGroupsUsingPOSTResponse200,
      400: ListallgroupsModel.listAllGroupsUsingPOSTResponse400,
      401: ListallgroupsModel.listAllGroupsUsingPOSTResponse401,
      500: ListallgroupsModel.listAllGroupsUsingPOSTResponse500,
    },
    detail: { tags: ['group'], operationId: 'listAllGroupsUsingPOST' },
  })
