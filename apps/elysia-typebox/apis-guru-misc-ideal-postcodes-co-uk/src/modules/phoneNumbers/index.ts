import { Elysia } from 'elysia'
import {
  BadRequestResponseSchema,
  CarrierSchema,
  ErrorResponseSchema,
  InvalidPhoneNumberSchema,
  PhoneNumberSchema,
  PhoneNumberResponseSchema,
} from '../../components/schemas'
import { PhoneNumbersModel } from './model'

export const phoneNumbers = new Elysia()
  .model({
    BadRequestResponse: BadRequestResponseSchema,
    Carrier: CarrierSchema,
    ErrorResponse: ErrorResponseSchema,
    InvalidPhoneNumber: InvalidPhoneNumberSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneNumberResponse: PhoneNumberResponseSchema,
  })
  .get('/phone_numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: PhoneNumbersModel.PhoneNumberValidationQuery,
    response: { 200: 'PhoneNumberResponse', 400: 'BadRequestResponse' },
    detail: {
      tags: ['Phone Numbers'],
      summary: 'Phone Number Validation',
      description: 'Query for and validate phone numbers.\n',
      operationId: 'PhoneNumberValidation',
    },
  })
