import { Elysia } from 'elysia'
import { ChecktokenModel } from './model'

export const checktoken = new Elysia()
  .get('/checkToken', () => { throw new Error('Not implemented') }, {
    response: {
      200: ChecktokenModel.checkTokenUsingGETResponse200,
      400: ChecktokenModel.checkTokenUsingGETResponse400,
      401: ChecktokenModel.checkTokenUsingGETResponse401,
      500: ChecktokenModel.checkTokenUsingGETResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns ok when the current api token is valid',
      operationId: 'checkTokenUsingGET',
    },
  })
  .post('/checkToken', () => { throw new Error('Not implemented') }, {
    response: {
      200: ChecktokenModel.checkTokenUsingPOSTResponse200,
      400: ChecktokenModel.checkTokenUsingPOSTResponse400,
      401: ChecktokenModel.checkTokenUsingPOSTResponse401,
      500: ChecktokenModel.checkTokenUsingPOSTResponse500,
    },
    detail: {
      tags: ['pad'],
      summary: 'returns ok when the current api token is valid',
      operationId: 'checkTokenUsingPOST',
    },
  })
