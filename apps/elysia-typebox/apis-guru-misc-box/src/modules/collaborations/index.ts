import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  CollaborationSchema,
  CollaborationsSchema,
  FileSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FolderSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  ItemsSchema,
  TermsOfServiceBaseSchema,
  UserBaseSchema,
  UserMiniSchema,
  WebLinkSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { CollaborationsModel } from './model'

export const collaborations = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    Collaboration: CollaborationSchema,
    Collaborations: CollaborationsSchema,
    File: FileSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    Folder: FolderSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    Items: ItemsSchema,
    TermsOfServiceBase: TermsOfServiceBaseSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
    WebLink: WebLinkSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .get('/collaborations', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollaborationsModel.get_collaborationsQuery,
    response: { 200: 'Collaborations', default: 'ClientError' },
    detail: {
      tags: ['Collaborations (List)'],
      summary: 'List pending collaborations',
      description: 'Retrieves all pending collaboration invites for this user.',
      operationId: 'get_collaborations',
    },
  })
  .post('/collaborations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CollaborationsModel.post_collaborationsQuery,
    body: CollaborationsModel.post_collaborationsBody,
    response: { 201: 'Collaboration', 403: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Collaborations'],
      summary: 'Create collaboration',
      description:
        "Adds a collaboration for a single user or a single group to a file\nor folder.\n\nCollaborations can be created using email address, user IDs, or a\ngroup IDs.\n\nIf a collaboration is being created with a group, access to\nthis endpoint is dependent on the group's ability to be invited.",
      operationId: 'post_collaborations',
    },
  })
  .get('/collaborations/:collaboration_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollaborationsModel.get_collaborations_idParams,
    query: CollaborationsModel.get_collaborations_idQuery,
    response: { 200: 'Collaboration', default: 'ClientError' },
    detail: {
      tags: ['Collaborations'],
      summary: 'Get collaboration',
      description: 'Retrieves a single collaboration.',
      operationId: 'get_collaborations_id',
    },
  })
  .put('/collaborations/:collaboration_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollaborationsModel.put_collaborations_idParams,
    body: CollaborationsModel.put_collaborations_idBody,
    response: {
      200: 'Collaboration',
      204: 'Collaboration',
      403: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Collaborations'],
      summary: 'Update collaboration',
      description:
        'Updates a collaboration.\nCan be used to change the owner of an item, or to\naccept collaboration invites.',
      operationId: 'put_collaborations_id',
    },
  })
  .delete('/collaborations/:collaboration_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollaborationsModel.delete_collaborations_idParams,
    response: { 204: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Collaborations'],
      summary: 'Remove collaboration',
      description: 'Deletes a single collaboration.',
      operationId: 'delete_collaborations_id',
    },
  })
