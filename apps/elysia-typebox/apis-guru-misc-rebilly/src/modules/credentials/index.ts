import { Elysia, t } from 'elysia'
import {
  BlankProblemSchema,
  CredentialSchema,
  CustomerLinkSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { CredentialsModel } from './model'

export const credentials = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    Credential: CredentialSchema,
    CustomerLink: CustomerLinkSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/credentials', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CredentialsModel.GetCredentialCollectionQuery,
    headers: CredentialsModel.GetCredentialCollectionHeaders,
    response: {
      200: CredentialsModel.GetCredentialCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Retrieve a list of credentials',
      description: 'Retrieve a list of credentials.\n',
      operationId: 'GetCredentialCollection',
    },
  })
  .post('/credentials', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CredentialsModel.PostCredentialHeaders,
    body: 'Credential',
    response: { 201: 'Credential', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Create a credential',
      description: 'Create a credential.\n',
      operationId: 'PostCredential',
    },
  })
  .get('/credentials/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CredentialsModel.GetCredentialParams,
    headers: CredentialsModel.GetCredentialHeaders,
    response: { 200: 'Credential', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Retrieve a credential',
      description: 'Retrieve a credential with specified identifier string.\n',
      operationId: 'GetCredential',
    },
  })
  .put('/credentials/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CredentialsModel.PutCredentialParams,
    headers: CredentialsModel.PutCredentialHeaders,
    body: 'Credential',
    response: {
      200: 'Credential',
      201: 'Credential',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Create or update a credential with predefined ID',
      description: 'Create or update a credential with predefined identifier string.\n',
      operationId: 'PutCredential',
    },
  })
  .delete('/credentials/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CredentialsModel.DeleteCredentialParams,
    headers: CredentialsModel.DeleteCredentialHeaders,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Customer Authentication'],
      summary: 'Delete a credential',
      description: 'Delete a credential with predefined identifier string.\n',
      operationId: 'DeleteCredential',
    },
  })
