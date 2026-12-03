import { Elysia } from 'elysia'
import {
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  OooEntryBaseSchema,
  OooEntryCreateRequestSchema,
  OooEntryResponseSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { OooEntriesModel } from './model'

export const oooEntries = new Elysia()
  .model({
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    OooEntryBase: OooEntryBaseSchema,
    OooEntryCreateRequest: OooEntryCreateRequestSchema,
    OooEntryResponse: OooEntryResponseSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/ooo_entries/:ooo_entry_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OooEntriesModel.getOooEntryParams,
    query: OooEntriesModel.getOooEntryQuery,
    response: {
      200: OooEntriesModel.getOooEntryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Ooo entries'],
      summary: 'Get an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:read</code>\n\nReturns the complete OOO entry record for a single OOO entry.',
      operationId: 'getOooEntry',
      security: [{ personalAccessToken: [] }, { oauth2: ['ooo_entries:read'] }],
    },
  })
  .put('/ooo_entries/:ooo_entry_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OooEntriesModel.updateOooEntryParams,
    query: OooEntriesModel.updateOooEntryQuery,
    body: OooEntriesModel.updateOooEntryBody,
    response: {
      200: OooEntriesModel.updateOooEntryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Ooo entries'],
      summary: 'Update an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:write</code>\n\nAn existing OOO entry can be updated by making a PUT request on the URL for\nthat OOO entry. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated OOO entry record.',
      operationId: 'updateOooEntry',
      security: [{ personalAccessToken: [] }, { oauth2: ['ooo_entries:write'] }],
    },
  })
  .delete('/ooo_entries/:ooo_entry_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OooEntriesModel.deleteOooEntryParams,
    query: OooEntriesModel.deleteOooEntryQuery,
    response: {
      200: OooEntriesModel.deleteOooEntryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Ooo entries'],
      summary: 'Delete an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:delete</code>\n\nA specific, existing OOO entry can be deleted by making a DELETE request on the URL for that OOO entry.\n\nReturns an empty data record.',
      operationId: 'deleteOooEntry',
      security: [{ personalAccessToken: [] }, { oauth2: ['ooo_entries:delete'] }],
    },
  })
  .get('/ooo_entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: OooEntriesModel.getOooEntriesQuery,
    response: {
      200: OooEntriesModel.getOooEntriesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Ooo entries'],
      summary: 'Get OOO entries for a user',
      description:
        '<b>Required scope: </b><code>ooo_entries:read</code>\n\nReturns a list of OOO entries for the specified user.',
      operationId: 'getOooEntries',
      security: [{ personalAccessToken: [] }, { oauth2: ['ooo_entries:read'] }],
    },
  })
  .post('/ooo_entries', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: OooEntriesModel.createOooEntryQuery,
    body: OooEntriesModel.createOooEntryBody,
    response: {
      201: OooEntriesModel.createOooEntryResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Ooo entries'],
      summary: 'Create an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:write</code>\n\nCreates a new OOO entry.\n\nReturns the full record of the newly created OOO entry.',
      operationId: 'createOooEntry',
      security: [{ personalAccessToken: [] }, { oauth2: ['ooo_entries:write'] }],
    },
  })
