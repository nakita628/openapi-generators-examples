import { Elysia, t } from 'elysia'
import {
  BlankProblemSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  ResetPasswordTokenSchema,
  SelfLinkSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { PasswordTokensModel } from './model'

export const passwordTokens = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResetPasswordToken: ResetPasswordTokenSchema,
    SelfLink: SelfLinkSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/password-tokens', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PasswordTokensModel.GetPasswordTokenCollectionQuery,
    headers: PasswordTokensModel.GetPasswordTokenCollectionHeaders,
    response: {
      200: PasswordTokensModel.GetPasswordTokenCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Retrieve a list of tokens',
      description: 'Retrieve a list of tokens.\n',
      operationId: 'GetPasswordTokenCollection',
    },
  })
  .post('/password-tokens', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PasswordTokensModel.PostPasswordTokenHeaders,
    body: 'ResetPasswordToken',
    response: { 201: 'ResetPasswordToken', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Create a Reset Password Token',
      description: 'Create a Reset Password Token.\n',
      operationId: 'PostPasswordToken',
    },
  })
  .get('/password-tokens/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PasswordTokensModel.GetPasswordTokenParams,
    headers: PasswordTokensModel.GetPasswordTokenHeaders,
    response: { 200: 'ResetPasswordToken', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Retrieve a Reset Password Token',
      description: 'Retrieve a Reset Password Token with specified identifier string.\n',
      operationId: 'GetPasswordToken',
    },
  })
  .delete('/password-tokens/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PasswordTokensModel.DeletePasswordTokenParams,
    headers: PasswordTokensModel.DeletePasswordTokenHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Delete a Reset Password Token',
      description: 'Delete a Reset Password Token with predefined identifier string.\n',
      operationId: 'DeletePasswordToken',
    },
  })
