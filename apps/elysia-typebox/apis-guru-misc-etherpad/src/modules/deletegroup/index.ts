import { Elysia } from 'elysia'
import { DeletegroupModel } from './model'

export const deletegroup = new Elysia()
  .get('/deleteGroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeletegroupModel.deleteGroupUsingGETQuery,
    response: {
      200: DeletegroupModel.deleteGroupUsingGETResponse200,
      400: DeletegroupModel.deleteGroupUsingGETResponse400,
      401: DeletegroupModel.deleteGroupUsingGETResponse401,
      500: DeletegroupModel.deleteGroupUsingGETResponse500,
    },
    detail: { tags: ['group'], summary: 'deletes a group', operationId: 'deleteGroupUsingGET' },
  })
  .post('/deleteGroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeletegroupModel.deleteGroupUsingPOSTQuery,
    response: {
      200: DeletegroupModel.deleteGroupUsingPOSTResponse200,
      400: DeletegroupModel.deleteGroupUsingPOSTResponse400,
      401: DeletegroupModel.deleteGroupUsingPOSTResponse401,
      500: DeletegroupModel.deleteGroupUsingPOSTResponse500,
    },
    detail: { tags: ['group'], summary: 'deletes a group', operationId: 'deleteGroupUsingPOST' },
  })
