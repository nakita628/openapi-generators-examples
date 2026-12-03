import { Elysia } from 'elysia'
import { APIErrorSchema, EmailValidateResponseSchema } from '../../components/schemas'
import { EmailValidateModel } from './model'

export const emailValidate = new Elysia()
  .model({ APIError: APIErrorSchema, EmailValidateResponse: EmailValidateResponseSchema })
  .get('/email-validate', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmailValidateModel.EmailValidateQuery,
    response: {
      200: 'EmailValidateResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Data Tools'],
      summary: 'Email Validate',
      description: 'Parse, validate and clean an email address',
      operationId: 'EmailValidate',
    },
  })
