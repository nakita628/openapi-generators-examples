import { Elysia } from 'elysia'
import {
  AsanaResourceSchema,
  AttachmentCompactSchema,
  AttachmentResponseSchema,
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  TaskCompactSchema,
} from '../../components/schemas'
import { AttachmentsModel } from './model'

export const attachments = new Elysia()
  .model({
    AsanaResource: AsanaResourceSchema,
    AttachmentCompact: AttachmentCompactSchema,
    AttachmentResponse: AttachmentResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    TaskCompact: TaskCompactSchema,
  })
  .get('/attachments', ({ query }) => { throw new Error('Not implemented') }, {
    query: AttachmentsModel.getAttachmentsForObjectQuery,
    response: {
      200: AttachmentsModel.getAttachmentsForObjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Get attachments from an object',
      description:
        'Returns the compact records for all attachments on the object.\n\nThere are three possible `parent` values for this request: `project`, `project_brief`, and `task`. For a project, an attachment refers to a file uploaded to the "Key resources" section in the project Overview. For a project brief, an attachment refers to inline files in the project brief itself. For a task, an attachment refers to a file directly associated to that task.',
      operationId: 'getAttachmentsForObject',
    },
  })
  .post('/attachments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AttachmentsModel.createAttachmentForObjectQuery,
    body: AttachmentsModel.createAttachmentForObjectBody,
    response: {
      200: AttachmentsModel.createAttachmentForObjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Upload an attachment',
      description:
        'Upload an attachment.\n\nThis method uploads an attachment on an object and returns the compact\nrecord for the created attachment object. This is possible by either:\n\n- Providing the URL of the external resource being attached, or\n- Downloading the file content first and then uploading it as any other attachment. Note that it is not possible to attach\nfiles from third party services such as Dropbox, Box, Vimeo & Google Drive via the API\n\nThe 100MB size limit on attachments in Asana is enforced on this endpoint.\n\nThis endpoint expects a multipart/form-data encoded request containing the full contents of the file to be uploaded.\n\nRequests made should follow the HTTP/1.1 specification that line\nterminators are of the form `CRLF` or `\\r\\n` outlined\n[here](http://www.w3.org/Protocols/HTTP/1.1/draft-ietf-http-v11-spec-01#Basic-Rules) in order for the server to reliably and properly handle the request.',
      operationId: 'createAttachmentForObject',
    },
  })
  .get('/attachments/:attachment_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AttachmentsModel.getAttachmentParams,
    query: AttachmentsModel.getAttachmentQuery,
    response: {
      200: AttachmentsModel.getAttachmentResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      424: 'ErrorResponse',
      500: 'ErrorResponse',
      501: 'ErrorResponse',
      503: 'ErrorResponse',
      504: 'ErrorResponse',
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Get an attachment',
      description: 'Get the full record for a single attachment.',
      operationId: 'getAttachment',
    },
  })
  .delete('/attachments/:attachment_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AttachmentsModel.deleteAttachmentParams,
    query: AttachmentsModel.deleteAttachmentQuery,
    response: {
      200: AttachmentsModel.deleteAttachmentResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Attachments'],
      summary: 'Delete an attachment',
      description: 'Deletes a specific, existing attachment.\n\nReturns an empty data record.',
      operationId: 'deleteAttachment',
    },
  })
