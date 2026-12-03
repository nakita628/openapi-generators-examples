import { Elysia } from 'elysia'
import {
  ActivitySchema,
  CollectionsSchema,
  ErrorSchema,
  FilesSchema,
  FoldersSchema,
  MetadataSchema,
  RevisionsSchema,
  RolesSchema,
  UsersSchema,
  VersionsSchema,
} from '../../components/schemas'
import { RevisionsModel } from './model'

export const revisions = new Elysia()
  .model({
    Activity: ActivitySchema,
    Collections: CollectionsSchema,
    Error: ErrorSchema,
    Files: FilesSchema,
    Folders: FoldersSchema,
    Metadata: MetadataSchema,
    Revisions: RevisionsSchema,
    Roles: RolesSchema,
    Users: UsersSchema,
    Versions: VersionsSchema,
  })
  .get('/revisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: RevisionsModel.getRevisionsQuery,
    response: {
      200: RevisionsModel.getRevisionsResponse200,
      401: RevisionsModel.getRevisionsResponse401,
      404: RevisionsModel.getRevisionsResponse404,
    },
    detail: {
      tags: ['Revisions'],
      summary: 'List Revisions',
      description: 'List the revisions.',
      operationId: 'getRevisions',
    },
  })
  .get('/revisions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RevisionsModel.getRevisionParams,
    query: RevisionsModel.getRevisionQuery,
    response: {
      200: RevisionsModel.getRevisionResponse200,
      401: RevisionsModel.getRevisionResponse401,
      404: RevisionsModel.getRevisionResponse404,
    },
    detail: {
      tags: ['Revisions'],
      summary: 'Retrieve a Revision',
      description: 'Retrieve a single revision by unique identifier.',
      operationId: 'getRevision',
    },
  })
