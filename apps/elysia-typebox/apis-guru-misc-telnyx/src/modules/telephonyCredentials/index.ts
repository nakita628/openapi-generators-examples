import { Elysia, t } from 'elysia'
import {
  PaginationMetaSchema,
  TelephonyCredentialSchema,
  TelephonyCredentialCreateRequestSchema,
  TelephonyCredentialUpdateRequestSchema,
} from '../../components/schemas'
import { TelephonyCredentialsModel } from './model'

export const telephonyCredentials = new Elysia()
  .model({
    PaginationMeta: PaginationMetaSchema,
    TelephonyCredential: TelephonyCredentialSchema,
    TelephonyCredentialCreateRequest: TelephonyCredentialCreateRequestSchema,
    TelephonyCredentialUpdateRequest: TelephonyCredentialUpdateRequestSchema,
  })
  .get('/telephony_credentials', ({ query }) => { throw new Error('Not implemented') }, {
    query: TelephonyCredentialsModel.findTelephonyCredentialsQuery,
    response: {
      200: TelephonyCredentialsModel.findTelephonyCredentialsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Credentials'],
      summary: 'List all credentials',
      description: 'List all On-demand Credentials.',
      operationId: 'findTelephonyCredentials',
    },
  })
  .post('/telephony_credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TelephonyCredentialCreateRequest',
    response: {
      201: TelephonyCredentialsModel.CreateTelephonyCredentialResponse201,
      422: t.Void(),
    },
    detail: {
      tags: ['Credentials'],
      summary: 'Create a credential',
      description: 'Create a credential.',
      operationId: 'CreateTelephonyCredential',
    },
  })
  .get('/telephony_credentials/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: TelephonyCredentialsModel.listTagsQuery,
    response: {
      200: TelephonyCredentialsModel.listTagsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Credentials'],
      summary: 'List all tags',
      description: 'Returns a list of tags used on Credentials',
      operationId: 'listTags',
    },
  })
  .get('/telephony_credentials/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TelephonyCredentialsModel.getTelephonyCredentialParams,
    response: {
      200: TelephonyCredentialsModel.getTelephonyCredentialResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Credentials'],
      summary: 'Get a credential',
      description: 'Get the details of an existing On-demand Credential.',
      operationId: 'getTelephonyCredential',
    },
  })
  .delete('/telephony_credentials/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TelephonyCredentialsModel.DeleteTelephonyCredentialParams,
    response: {
      200: TelephonyCredentialsModel.DeleteTelephonyCredentialResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Credentials'],
      summary: 'Delete a credential',
      description: 'Delete an existing credential.',
      operationId: 'DeleteTelephonyCredential',
    },
  })
  .patch('/telephony_credentials/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TelephonyCredentialsModel.UpdateTelephonyCredentialParams,
    body: 'TelephonyCredentialUpdateRequest',
    response: {
      200: TelephonyCredentialsModel.UpdateTelephonyCredentialResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Credentials'],
      summary: 'Update a credential',
      description: 'Update an existing credential.',
      operationId: 'UpdateTelephonyCredential',
    },
  })
  .post('/telephony_credentials/:id/actions/:action', ({ params }) => { throw new Error('Not implemented') }, {
    params: TelephonyCredentialsModel.telephonyCredentialActionParams,
    response: {
      200: TelephonyCredentialsModel.telephonyCredentialActionResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Credentials'],
      summary: 'Perform activate or deactivate action on provided Credential',
      description:
        'Perform activate or deactivate action on provided Credential. Activate action will change the status to active, making it possible to connect calls with the credential. Deactivate action will change the status to inactive, making it impossible to connect calls with the credential.',
      operationId: 'telephonyCredentialAction',
    },
  })
  .post('/telephony_credentials/:id/token', ({ params }) => { throw new Error('Not implemented') }, {
    params: TelephonyCredentialsModel.CreateTelephonyCredentialTokenParams,
    response: { 201: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Access Tokens'],
      summary: 'Create an Access Token.',
      description: 'Create an Access Token (JWT) for the credential.',
      operationId: 'CreateTelephonyCredentialToken',
    },
  })
