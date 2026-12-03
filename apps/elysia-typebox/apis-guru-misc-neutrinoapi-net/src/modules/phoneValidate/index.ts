import { Elysia } from 'elysia'
import { APIErrorSchema, PhoneValidateResponseSchema } from '../../components/schemas'
import { PhoneValidateModel } from './model'

export const phoneValidate = new Elysia()
  .model({ APIError: APIErrorSchema, PhoneValidateResponse: PhoneValidateResponseSchema })
  .get('/phone-validate', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneValidateModel.PhoneValidateQuery,
    response: {
      200: 'PhoneValidateResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Data Tools'],
      summary: 'Phone Validate',
      description: 'Parse, validate and get location information about a phone number',
      operationId: 'PhoneValidate',
    },
  })
