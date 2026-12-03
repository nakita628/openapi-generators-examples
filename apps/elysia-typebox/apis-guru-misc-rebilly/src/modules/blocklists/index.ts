import { Elysia, t } from 'elysia'
import {
  BlankProblemSchema,
  BlocklistSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { BlocklistsModel } from './model'

export const blocklists = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    Blocklist: BlocklistSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/blocklists', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BlocklistsModel.GetBlocklistCollectionQuery,
    headers: BlocklistsModel.GetBlocklistCollectionHeaders,
    response: {
      200: BlocklistsModel.GetBlocklistCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Blocklists'],
      summary: 'Retrieve a list of blocklists',
      description: 'Retrieve a list of blocklists.\n',
      operationId: 'GetBlocklistCollection',
    },
  })
  .post('/blocklists', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BlocklistsModel.PostBlocklistHeaders,
    body: 'Blocklist',
    response: { 201: 'Blocklist', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Blocklists'],
      summary: 'Create a blocklist',
      description: 'Create a blocklist.\n',
      operationId: 'PostBlocklist',
    },
  })
  .get('/blocklists/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BlocklistsModel.GetBlocklistParams,
    headers: BlocklistsModel.GetBlocklistHeaders,
    response: { 200: 'Blocklist', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Blocklists'],
      summary: 'Retrieve a blocklist',
      description: 'Retrieve a blocklist with specified identifier string.\n',
      operationId: 'GetBlocklist',
    },
  })
  .put('/blocklists/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BlocklistsModel.PutBlocklistParams,
    headers: BlocklistsModel.PutBlocklistHeaders,
    body: 'Blocklist',
    response: { 201: 'Blocklist', 401: 'Error', 403: 'Error', 409: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Blocklists'],
      summary: 'Create a blocklist with predefined ID',
      description: 'Create a blocklist with predefined identifier string.\n',
      operationId: 'PutBlocklist',
    },
  })
  .delete('/blocklists/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BlocklistsModel.DeleteBlocklistParams,
    headers: BlocklistsModel.DeleteBlocklistHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Blocklists'],
      summary: 'Delete a blocklist',
      description: 'Delete a blocklist with predefined identifier string.\n',
      operationId: 'DeleteBlocklist',
    },
  })
