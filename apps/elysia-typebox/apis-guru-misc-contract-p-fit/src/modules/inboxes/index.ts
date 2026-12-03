import { Elysia, t } from 'elysia'
import {
  DocumentModelGetSchema,
  DocumentModelPaginatedSchema,
  FileModelGetSchema,
  InboxModelGetSchema,
  InboxModelPatchSchema,
  InboxModelPostSchema,
  StateModelGetSchema,
  StatusDataModelSchema,
  TimingsModelGetSchema,
} from '../../components/schemas'
import { InboxesModel } from './model'

export const inboxes = new Elysia()
  .model({
    DocumentModelGet: DocumentModelGetSchema,
    DocumentModelPaginated: DocumentModelPaginatedSchema,
    FileModelGet: FileModelGetSchema,
    InboxModelGet: InboxModelGetSchema,
    InboxModelPatch: InboxModelPatchSchema,
    InboxModelPost: InboxModelPostSchema,
    StateModelGet: StateModelGetSchema,
    StatusDataModel: StatusDataModelSchema,
    TimingsModelGet: TimingsModelGetSchema,
  })
  .get('/inboxes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: InboxesModel.get_inboxes_resourceHeaders,
    response: { 200: InboxesModel.get_inboxes_resourceResponse200 },
    detail: {
      tags: ['inboxes'],
      summary: 'Get list of inboxes',
      description: 'Simply return the list of inboxes',
      operationId: 'get_inboxes_resource',
    },
  })
  .post('/inboxes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InboxesModel.post_inboxes_resourceHeaders,
    body: 'InboxModelPost',
    response: { 201: 'InboxModelGet', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['inboxes'],
      summary: 'Create an inbox',
      description:
        'Create a new inbox in the given **project**\n\n**Permission required:** create_inbox',
      operationId: 'post_inboxes_resource',
    },
  })
  .get('/inboxes/:inbox_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.get_inbox_resourceParams,
    headers: InboxesModel.get_inbox_resourceHeaders,
    response: { 200: 'InboxModelGet', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['inboxes'],
      summary: 'Get Inbox attributes',
      description: 'Get the given inbox attributes\n\n**Permission required:** view_list',
      operationId: 'get_inbox_resource',
    },
  })
  .delete('/inboxes/:inbox_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.delete_inbox_resourceParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['inboxes'],
      summary: 'Delete an inbox',
      description:
        'Delete the given inbox.\n\n**WARNING** This will completely remove the inbox, this is not recoverable',
      operationId: 'delete_inbox_resource',
    },
  })
  .patch('/inboxes/:inbox_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.patch_inbox_resourceParams,
    headers: InboxesModel.patch_inbox_resourceHeaders,
    body: 'InboxModelPatch',
    response: { 200: 'InboxModelGet', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['inboxes'],
      summary: 'Update inbox',
      description:
        'Update the given inbox with the provided arguments\n\n**Permission required:** view_list',
      operationId: 'patch_inbox_resource',
    },
  })
  .get('/inboxes/:inbox_id/document_versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.get_inbox_document_versions_resourceParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['inboxes'], operationId: 'get_inbox_document_versions_resource' },
  })
  .get('/inboxes/:inbox_id/documents', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.get_inbox_document_resourceParams,
    headers: InboxesModel.get_inbox_document_resourceHeaders,
    response: {
      200: InboxesModel.get_inbox_document_resourceResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['inboxes'],
      summary: 'Get documents in the inbox',
      description: '**Permission required:** view_list',
      operationId: 'get_inbox_document_resource',
    },
  })
  .delete('/inboxes/:inbox_id/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.delete_inbox_document_resourceParams,
    query: InboxesModel.delete_inbox_document_resourceQuery,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['inboxes'],
      summary: 'Delete documents',
      description:
        'in the given inbox.\n\nhow parameter: if how == "FULL", we delete the entire document, including its source files\nif how == "SOURCE_FILES", we only remove the (source) files and we set the archived flag. In practice this means\nall information in the database (json) remains available, but you can no longer download / visualise the original document.\n\nwhat parameter: if what == "DONE", we will only delete files which have status_data.feedback == True\nif what == "ALL" we will delete all files\n\nStart_date and end_date: when specified we will only delete files which are received after (respectively before) the timestamp\n\n**WARNING** This will completely remove the documents, this is **not recoverable**',
      operationId: 'delete_inbox_document_resource',
    },
  })
  .get('/inboxes/:inbox_id/paginated', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.get_inbox_paginated_resourceParams,
    query: InboxesModel.get_inbox_paginated_resourceQuery,
    headers: InboxesModel.get_inbox_paginated_resourceHeaders,
    response: {
      200: InboxesModel.get_inbox_paginated_resourceResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['inboxes'],
      summary: 'Get paginated list of documents in the inbox',
      description: '**Permission required:** view_list',
      operationId: 'get_inbox_paginated_resource',
    },
  })
  .post('/inboxes/:inbox_id/reprocess', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.post_inbox_reprocess_resourceParams,
    query: InboxesModel.post_inbox_reprocess_resourceQuery,
    body: InboxesModel.post_inbox_reprocess_resourceBody,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['inboxes'],
      summary: 'Schedule inbox reprocessing',
      description:
        'This endpoint schedule reprocessing for documents in the given inbox; this will call the async processing,\njust like async document upload\n\n\n**Permission required:** upload',
      operationId: 'post_inbox_reprocess_resource',
    },
  })
