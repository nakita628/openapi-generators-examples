import { Elysia } from 'elysia'
import { CreategrouppadModel } from './model'

export const creategrouppad = new Elysia()
  .get('/createGroupPad', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreategrouppadModel.createGroupPadUsingGETQuery,
    response: {
      200: CreategrouppadModel.createGroupPadUsingGETResponse200,
      400: CreategrouppadModel.createGroupPadUsingGETResponse400,
      401: CreategrouppadModel.createGroupPadUsingGETResponse401,
      500: CreategrouppadModel.createGroupPadUsingGETResponse500,
    },
    detail: {
      tags: ['group'],
      summary: 'creates a new pad in this group',
      operationId: 'createGroupPadUsingGET',
    },
  })
  .post('/createGroupPad', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreategrouppadModel.createGroupPadUsingPOSTQuery,
    response: {
      200: CreategrouppadModel.createGroupPadUsingPOSTResponse200,
      400: CreategrouppadModel.createGroupPadUsingPOSTResponse400,
      401: CreategrouppadModel.createGroupPadUsingPOSTResponse401,
      500: CreategrouppadModel.createGroupPadUsingPOSTResponse500,
    },
    detail: {
      tags: ['group'],
      summary: 'creates a new pad in this group',
      operationId: 'createGroupPadUsingPOST',
    },
  })
