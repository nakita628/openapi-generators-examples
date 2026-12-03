import { Elysia } from 'elysia'
import { MockModel } from './model'

export const mock = new Elysia()
  .post('/mock/fail', () => { throw new Error('Not implemented') }, {
    response: {
      200: MockModel.httpRequestSpecMocksFailResponse200,
      400: MockModel.httpRequestSpecMocksFailResponse400,
      401: MockModel.httpRequestSpecMocksFailResponse401,
      403: MockModel.httpRequestSpecMocksFailResponse403,
      404: MockModel.httpRequestSpecMocksFailResponse404,
      500: MockModel.httpRequestSpecMocksFailResponse500,
    },
    detail: { tags: [], operationId: 'httpRequestSpecMocks.fail' },
  })
  .post('/mock/mirror-body', () => { throw new Error('Not implemented') }, {
    response: {
      200: MockModel.httpRequestSpecMocksMirrorBodyResponse200,
      400: MockModel.httpRequestSpecMocksMirrorBodyResponse400,
      401: MockModel.httpRequestSpecMocksMirrorBodyResponse401,
      403: MockModel.httpRequestSpecMocksMirrorBodyResponse403,
      404: MockModel.httpRequestSpecMocksMirrorBodyResponse404,
      500: MockModel.httpRequestSpecMocksMirrorBodyResponse500,
    },
    detail: { tags: [], operationId: 'httpRequestSpecMocks.mirrorBody' },
  })
