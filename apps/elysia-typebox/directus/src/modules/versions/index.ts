import { Elysia, t } from 'elysia'
import {
  CollectionsSchema,
  ErrorSchema,
  FilesSchema,
  FoldersSchema,
  MetadataSchema,
  RolesSchema,
  UsersSchema,
  VersionsSchema,
} from '../../components/schemas'
import { VersionsModel } from './model'

export const versions = new Elysia()
  .model({
    Collections: CollectionsSchema,
    Error: ErrorSchema,
    Files: FilesSchema,
    Folders: FoldersSchema,
    Metadata: MetadataSchema,
    Roles: RolesSchema,
    Users: UsersSchema,
    Versions: VersionsSchema,
  })
  .get('/versions', ({ query }) => { throw new Error('Not implemented') }, {
    query: VersionsModel.getContentVersionsQuery,
    response: {
      200: VersionsModel.getContentVersionsResponse200,
      401: VersionsModel.getContentVersionsResponse401,
      404: VersionsModel.getContentVersionsResponse404,
    },
    detail: {
      tags: ['Versions'],
      summary: 'List Content Versions',
      description: 'Get all Content Versions.',
      operationId: 'getContentVersions',
    },
  })
  .post('/versions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: VersionsModel.createContentVersionQuery,
    body: VersionsModel.createContentVersionBody,
    response: {
      200: VersionsModel.createContentVersionResponse200,
      401: VersionsModel.createContentVersionResponse401,
      404: VersionsModel.createContentVersionResponse404,
    },
    detail: {
      tags: ['Versions'],
      summary: 'Create Multiple Content Versions',
      description: 'Create multiple new Content Versions.',
      operationId: 'createContentVersion',
    },
  })
  .delete('/versions', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: VersionsModel.deleteContentVersionsResponse401 },
    detail: {
      tags: ['Versions'],
      summary: 'Delete Multiple Content Versions',
      description: 'Delete multiple existing Content Versions.',
      operationId: 'deleteContentVersions',
    },
  })
  .patch('/versions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: VersionsModel.updateContentVersionsQuery,
    body: VersionsModel.updateContentVersionsBody,
    response: {
      200: VersionsModel.updateContentVersionsResponse200,
      401: VersionsModel.updateContentVersionsResponse401,
    },
    detail: {
      tags: ['Versions'],
      summary: 'Update Multiple Content Versions',
      description: 'Update multiple Content Versions at the same time.',
      operationId: 'updateContentVersions',
    },
  })
  .get('/versions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VersionsModel.getContentVersionParams,
    query: VersionsModel.getContentVersionQuery,
    response: {
      200: VersionsModel.getContentVersionResponse200,
      401: VersionsModel.getContentVersionResponse401,
      404: VersionsModel.getContentVersionResponse404,
    },
    detail: {
      tags: ['Versions'],
      summary: 'Retrieve a Content Version',
      description: 'Retrieve a single Content Version by unique identifier.',
      operationId: 'getContentVersion',
    },
  })
  .delete('/versions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VersionsModel.deleteContentVersionParams,
    response: {
      200: t.Void(),
      401: VersionsModel.deleteContentVersionResponse401,
      404: VersionsModel.deleteContentVersionResponse404,
    },
    detail: {
      tags: ['Versions'],
      summary: 'Delete a Content Version',
      description: 'Delete an existing Content Version.',
      operationId: 'deleteContentVersion',
    },
  })
  .patch('/versions/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: VersionsModel.updateContentVersionParams,
    query: VersionsModel.updateContentVersionQuery,
    body: VersionsModel.updateContentVersionBody,
    response: {
      200: VersionsModel.updateContentVersionResponse200,
      401: VersionsModel.updateContentVersionResponse401,
      404: VersionsModel.updateContentVersionResponse404,
    },
    detail: {
      tags: ['Versions'],
      summary: 'Update a Content Version',
      description: 'Update an existing Content Version.',
      operationId: 'updateContentVersion',
    },
  })
  .post('/versions/:id/save', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VersionsModel.saveContentVersionParams,
    body: VersionsModel.saveContentVersionBody,
    response: {
      200: VersionsModel.saveContentVersionResponse200,
      401: VersionsModel.saveContentVersionResponse401,
      404: VersionsModel.saveContentVersionResponse404,
    },
    detail: {
      tags: ['Versions'],
      summary: 'Save to a Content Version',
      description: 'Save item changes to an existing Content Version.',
      operationId: 'saveContentVersion',
    },
  })
  .get('/versions/:id/compare', ({ params }) => { throw new Error('Not implemented') }, {
    params: VersionsModel.compareContentVersionParams,
    response: {
      200: VersionsModel.compareContentVersionResponse200,
      401: VersionsModel.compareContentVersionResponse401,
      404: VersionsModel.compareContentVersionResponse404,
    },
    detail: {
      tags: ['Versions'],
      summary: 'Compare a Content Version',
      description: 'Compare an existing Content Version with the main version of the item.',
      operationId: 'compareContentVersion',
    },
  })
  .post('/versions/:id/promote', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VersionsModel.promoteContentVersionParams,
    body: VersionsModel.promoteContentVersionBody,
    response: {
      200: VersionsModel.promoteContentVersionResponse200,
      401: VersionsModel.promoteContentVersionResponse401,
      404: VersionsModel.promoteContentVersionResponse404,
    },
    detail: {
      tags: ['Versions'],
      summary: 'Promote a Content Version',
      description:
        'Pass the current hash of the main version of the item (obtained from the `compare` endpoint) along with an optional array of field names of which the values are to be promoted (by default, all fields are selected).',
      operationId: 'promoteContentVersion',
    },
  })
