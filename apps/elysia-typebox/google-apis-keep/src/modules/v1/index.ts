import { Elysia } from 'elysia'
import {
  AttachmentSchema,
  BatchCreatePermissionsRequestSchema,
  BatchCreatePermissionsResponseSchema,
  BatchDeletePermissionsRequestSchema,
  CreatePermissionRequestSchema,
  EmptySchema,
  FamilySchema,
  GroupSchema,
  ListContentSchema,
  ListItemSchema,
  ListNotesResponseSchema,
  NoteSchema,
  PermissionSchema,
  SectionSchema,
  TextContentSchema,
  UserSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    BatchCreatePermissionsRequest: BatchCreatePermissionsRequestSchema,
    BatchCreatePermissionsResponse: BatchCreatePermissionsResponseSchema,
    BatchDeletePermissionsRequest: BatchDeletePermissionsRequestSchema,
    CreatePermissionRequest: CreatePermissionRequestSchema,
    Empty: EmptySchema,
    Family: FamilySchema,
    Group: GroupSchema,
    ListContent: ListContentSchema,
    ListItem: ListItemSchema,
    ListNotesResponse: ListNotesResponseSchema,
    Note: NoteSchema,
    Permission: PermissionSchema,
    Section: SectionSchema,
    TextContent: TextContentSchema,
    User: UserSchema,
  })
  .get('/v1/notes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.keepNotesListQuery,
    response: { 200: 'ListNotesResponse' },
    detail: {
      tags: ['notes'],
      description:
        "Lists notes. Every list call returns a page of results with `page_size` as the upper bound of returned items. A `page_size` of zero allows the server to choose the upper bound. The ListNotesResponse contains at most `page_size` entries. If there are more things left to list, it provides a `next_page_token` value. (Page tokens are opaque values.) To get the next page of results, copy the result's `next_page_token` into the next request's `page_token`. Repeat until the `next_page_token` returned with a page of results is empty. ListNotes return consistent results in the face of concurrent changes, or signals that it cannot with an ABORTED error.",
      operationId: 'keep.notes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/keep'],
          Oauth2c: ['https://www.googleapis.com/auth/keep'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/keep.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/keep.readonly'],
        },
      ],
    },
  })
  .post('/v1/notes', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.keepNotesCreateQuery,
    body: 'Note',
    response: { 200: 'Note' },
    detail: {
      tags: ['notes'],
      description: 'Creates a new note.',
      operationId: 'keep.notes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/keep'],
          Oauth2c: ['https://www.googleapis.com/auth/keep'],
        },
      ],
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.keepNotesGetParams,
    query: V1Model.keepNotesGetQuery,
    response: { 200: 'Note' },
    detail: {
      tags: ['notes'],
      description: 'Gets a note.',
      operationId: 'keep.notes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/keep'],
          Oauth2c: ['https://www.googleapis.com/auth/keep'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/keep.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/keep.readonly'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.keepNotesDeleteParams,
    query: V1Model.keepNotesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['notes'],
      description:
        'Deletes a note. Caller must have the `OWNER` role on the note to delete. Deleting a note removes the resource immediately and cannot be undone. Any collaborators will lose access to the note.',
      operationId: 'keep.notes.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/keep'],
          Oauth2c: ['https://www.googleapis.com/auth/keep'],
        },
      ],
    },
  })
  .post('/v1/:parent/permissions:batchCreate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.keepNotesPermissionsBatchCreateParams,
    query: V1Model.keepNotesPermissionsBatchCreateQuery,
    body: 'BatchCreatePermissionsRequest',
    response: { 200: 'BatchCreatePermissionsResponse' },
    detail: {
      tags: ['notes'],
      description:
        'Creates one or more permissions on the note. Only permissions with the `WRITER` role may be created. If adding any permission fails, then the entire request fails and no changes are made.',
      operationId: 'keep.notes.permissions.batchCreate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/keep'],
          Oauth2c: ['https://www.googleapis.com/auth/keep'],
        },
      ],
    },
  })
  .post('/v1/:parent/permissions:batchDelete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.keepNotesPermissionsBatchDeleteParams,
    query: V1Model.keepNotesPermissionsBatchDeleteQuery,
    body: 'BatchDeletePermissionsRequest',
    response: { 200: 'Empty' },
    detail: {
      tags: ['notes'],
      description:
        "Deletes one or more permissions on the note. The specified entities will immediately lose access. A permission with the `OWNER` role can't be removed. If removing a permission fails, then the entire request fails and no changes are made. Returns a 400 bad request error if a specified permission does not exist on the note.",
      operationId: 'keep.notes.permissions.batchDelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/keep'],
          Oauth2c: ['https://www.googleapis.com/auth/keep'],
        },
      ],
    },
  })
