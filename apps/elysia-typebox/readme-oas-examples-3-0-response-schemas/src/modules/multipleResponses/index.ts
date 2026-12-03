import { Elysia } from 'elysia'
import { MultipleResponsesModel } from './model'

export const multipleResponses = new Elysia().get('/multiple-responses/object', () => { throw new Error('Not implemented') }, {
  response: {
    200: MultipleResponsesModel.getMultipleResponsesObjectResponse200,
    400: MultipleResponsesModel.getMultipleResponsesObjectResponse400,
  },
  detail: { tags: [], summary: 'Object', operationId: 'getMultipleResponsesObject' },
})
