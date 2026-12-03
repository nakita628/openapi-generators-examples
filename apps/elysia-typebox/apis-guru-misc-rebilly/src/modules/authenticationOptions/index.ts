import { Elysia } from 'elysia'
import {
  AuthenticationOptionsSchema,
  BlankProblemSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  ProblemSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { AuthenticationOptionsModel } from './model'

export const authenticationOptions = new Elysia()
  .model({
    AuthenticationOptions: AuthenticationOptionsSchema,
    BlankProblem: BlankProblemSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Problem: ProblemSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/authentication-options', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AuthenticationOptionsModel.GetAuthenticationOptionHeaders,
    response: {
      200: AuthenticationOptionsModel.GetAuthenticationOptionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Read current authentication options',
      description: 'Read current authentication options.\n',
      operationId: 'GetAuthenticationOption',
    },
  })
  .put('/authentication-options', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AuthenticationOptionsModel.PutAuthenticationOptionHeaders,
    body: 'AuthenticationOptions',
    response: { 200: 'AuthenticationOptions', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Change authentication options',
      description: 'Change options.\n',
      operationId: 'PutAuthenticationOption',
    },
  })
