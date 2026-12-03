import { Elysia } from 'elysia'
import { CreategroupModel } from './model'

export const creategroup = new Elysia()
  .get('/createGroup', () => { throw new Error('Not implemented') }, {
    response: {
      200: CreategroupModel.createGroupUsingGETResponse200,
      400: CreategroupModel.createGroupUsingGETResponse400,
      401: CreategroupModel.createGroupUsingGETResponse401,
      500: CreategroupModel.createGroupUsingGETResponse500,
    },
    detail: { tags: ['group'], summary: 'creates a new group', operationId: 'createGroupUsingGET' },
  })
  .post('/createGroup', () => { throw new Error('Not implemented') }, {
    response: {
      200: CreategroupModel.createGroupUsingPOSTResponse200,
      400: CreategroupModel.createGroupUsingPOSTResponse400,
      401: CreategroupModel.createGroupUsingPOSTResponse401,
      500: CreategroupModel.createGroupUsingPOSTResponse500,
    },
    detail: {
      tags: ['group'],
      summary: 'creates a new group',
      operationId: 'createGroupUsingPOST',
    },
  })
