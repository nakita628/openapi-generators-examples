import { Elysia } from 'elysia'
import {
  AllowlistIdentifierSchema,
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
} from '../../components/schemas'
import { AllowlistIdentifiersModel } from './model'

export const allowlistIdentifiers = new Elysia()
  .model({
    AllowlistIdentifier: AllowlistIdentifierSchema,
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
  })
  .get('/allowlist_identifiers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AllowlistIdentifiersModel.ListAllowlistIdentifiersQuery,
    response: {
      200: AllowlistIdentifiersModel.ListAllowlistIdentifiersResponse200,
      401: 'ClerkErrors',
      402: 'ClerkErrors',
    },
    detail: {
      tags: ['Allow-list / Block-list'],
      summary: 'List all identifiers on the allow-list',
      description: 'Get a list of all identifiers allowed to sign up to an instance',
      operationId: 'ListAllowlistIdentifiers',
    },
  })
  .post('/allowlist_identifiers', ({ body }) => { throw new Error('Not implemented') }, {
    body: AllowlistIdentifiersModel.CreateAllowlistIdentifierBody,
    response: {
      200: 'AllowlistIdentifier',
      400: 'ClerkErrors',
      402: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Allow-list / Block-list'],
      summary: 'Add identifier to the allow-list',
      description: 'Create an identifier allowed to sign up to an instance',
      operationId: 'CreateAllowlistIdentifier',
    },
  })
  .delete('/allowlist_identifiers/:identifier_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AllowlistIdentifiersModel.DeleteAllowlistIdentifierParams,
    response: { 200: 'DeletedObject', 402: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Allow-list / Block-list'],
      summary: 'Delete identifier from allow-list',
      description: 'Delete an identifier from the instance allow-list',
      operationId: 'DeleteAllowlistIdentifier',
    },
  })
