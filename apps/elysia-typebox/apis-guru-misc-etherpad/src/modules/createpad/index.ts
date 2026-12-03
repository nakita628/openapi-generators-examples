import { Elysia } from 'elysia'
import { CreatepadModel } from './model'

export const createpad = new Elysia()
  .get('/createPad', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreatepadModel.createPadUsingGETQuery,
    response: {
      200: CreatepadModel.createPadUsingGETResponse200,
      400: CreatepadModel.createPadUsingGETResponse400,
      401: CreatepadModel.createPadUsingGETResponse401,
      500: CreatepadModel.createPadUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      description:
        'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
      operationId: 'createPadUsingGET',
    },
  })
  .post('/createPad', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreatepadModel.createPadUsingPOSTQuery,
    response: {
      200: CreatepadModel.createPadUsingPOSTResponse200,
      400: CreatepadModel.createPadUsingPOSTResponse400,
      401: CreatepadModel.createPadUsingPOSTResponse401,
      500: CreatepadModel.createPadUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      description:
        'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
      operationId: 'createPadUsingPOST',
    },
  })
