import { Elysia } from 'elysia'
import { ValidateModel } from './model'

export const validate = new Elysia().get('/validate', () => { throw new Error('Not implemented') }, {
  response: {
    200: ValidateModel.getValidityResponse200,
    401: ValidateModel.getValidityResponse401,
    403: ValidateModel.getValidityResponse403,
    429: ValidateModel.getValidityResponse429,
    500: ValidateModel.getValidityResponse500,
  },
  detail: {
    tags: ['Validation'],
    summary: 'Validate API key',
    description:
      'Endpoint used to test the validity and some basic information about a specific API Key.',
    operationId: 'getValidity',
  },
})
