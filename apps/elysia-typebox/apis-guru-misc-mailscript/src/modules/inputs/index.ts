import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  GetAllInputsResponseSchema,
  MailscriptEmailInputSchema,
} from '../../components/schemas'
import { InputsModel } from './model'

export const inputs = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    GetAllInputsResponse: GetAllInputsResponseSchema,
    MailscriptEmailInput: MailscriptEmailInputSchema,
  })
  .get('/inputs', ({ query }) => { throw new Error('Not implemented') }, {
    query: InputsModel.getAllInputsQuery,
    response: { 200: 'GetAllInputsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: {
      tags: ['inputs'],
      summary: 'Get all inputs you have access to',
      operationId: 'getAllInputs',
    },
  })
