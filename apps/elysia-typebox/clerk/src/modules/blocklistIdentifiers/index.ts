import { Elysia } from 'elysia'
import {
  BlocklistIdentifierSchema,
  BlocklistIdentifiersSchema,
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
} from '../../components/schemas'
import { BlocklistIdentifiersModel } from './model'

export const blocklistIdentifiers = new Elysia()
  .model({
    BlocklistIdentifier: BlocklistIdentifierSchema,
    BlocklistIdentifiers: BlocklistIdentifiersSchema,
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
  })
  .get('/blocklist_identifiers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BlocklistIdentifiers', 401: 'ClerkErrors', 402: 'ClerkErrors' },
    detail: {
      tags: ['Allow-list / Block-list'],
      summary: 'List all identifiers on the block-list',
      description: 'Get a list of all identifiers which are not allowed to access an instance',
      operationId: 'ListBlocklistIdentifiers',
    },
  })
  .post('/blocklist_identifiers', ({ body }) => { throw new Error('Not implemented') }, {
    body: BlocklistIdentifiersModel.CreateBlocklistIdentifierBody,
    response: {
      200: 'BlocklistIdentifier',
      400: 'ClerkErrors',
      402: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Allow-list / Block-list'],
      summary: 'Add identifier to the block-list',
      description: 'Create an identifier that is blocked from accessing an instance',
      operationId: 'CreateBlocklistIdentifier',
    },
  })
  .delete('/blocklist_identifiers/:identifier_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BlocklistIdentifiersModel.DeleteBlocklistIdentifierParams,
    response: { 200: 'DeletedObject', 402: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Allow-list / Block-list'],
      summary: 'Delete identifier from block-list',
      description: 'Delete an identifier from the instance block-list',
      operationId: 'DeleteBlocklistIdentifier',
    },
  })
