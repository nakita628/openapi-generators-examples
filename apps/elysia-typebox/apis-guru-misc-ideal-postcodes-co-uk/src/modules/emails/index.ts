import { Elysia } from 'elysia'
import {
  BadRequestResponseSchema,
  EmailSchema,
  EmailResponseSchema,
  ErrorResponseSchema,
  UnknownEmailSchema,
} from '../../components/schemas'
import { EmailsModel } from './model'

export const emails = new Elysia()
  .model({
    BadRequestResponse: BadRequestResponseSchema,
    Email: EmailSchema,
    EmailResponse: EmailResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    UnknownEmail: UnknownEmailSchema,
  })
  .get('/emails', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmailsModel.EmailValidationQuery,
    response: { 200: 'EmailResponse', 400: 'BadRequestResponse' },
    detail: {
      tags: ['Emails'],
      summary: 'Email Validation',
      description: 'Query for and validate email addresses.\n',
      operationId: 'EmailValidation',
    },
  })
