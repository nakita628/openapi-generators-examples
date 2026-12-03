import { Elysia, t } from 'elysia'
import {
  AttachmentSchema,
  AttachmentResourceLinkSchema,
  BlankProblemSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  FileSchema,
  FileDownloadLinkSchema,
  FileEmbedSchema,
  FileLinkSchema,
  InvalidErrorSchema,
  LinkSchema,
  PermalinkLinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  SignedLinkLinkSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { AttachmentsModel } from './model'

export const attachments = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    AttachmentResourceLink: AttachmentResourceLinkSchema,
    BlankProblem: BlankProblemSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    File: FileSchema,
    FileDownloadLink: FileDownloadLinkSchema,
    FileEmbed: FileEmbedSchema,
    FileLink: FileLinkSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    PermalinkLink: PermalinkLinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    SignedLinkLink: SignedLinkLinkSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/attachments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AttachmentsModel.GetAttachmentCollectionQuery,
    headers: AttachmentsModel.GetAttachmentCollectionHeaders,
    response: {
      200: AttachmentsModel.GetAttachmentCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Files'],
      summary: 'Retrieve a list of Attachments',
      description:
        'Retrieve a list of attachments.\nYou may sort by the id, name, relatedId, relatedType, fileId, createdTime, and updatedTime.\n',
      operationId: 'GetAttachmentCollection',
    },
  })
  .post('/attachments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AttachmentsModel.PostAttachmentHeaders,
    body: 'Attachment',
    response: { 201: 'Attachment', 401: 'Error', 403: 'Error', 409: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Files'],
      summary: 'Create an Attachment',
      description: 'Create an Attachment.\n',
      operationId: 'PostAttachment',
    },
  })
  .get('/attachments/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AttachmentsModel.GetAttachmentParams,
    headers: AttachmentsModel.GetAttachmentHeaders,
    response: { 200: 'Attachment', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Files'],
      summary: 'Retrieve an Attachment',
      description: 'Retrieve a Attachment with specified identifier string.\n',
      operationId: 'GetAttachment',
    },
  })
  .put('/attachments/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AttachmentsModel.PutAttachmentParams,
    headers: AttachmentsModel.PutAttachmentHeaders,
    body: 'Attachment',
    response: {
      200: 'Attachment',
      201: 'Attachment',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['Files'],
      summary: 'Update the Attachment with predefined ID',
      description: 'Update the Attachment with predefined ID.\n',
      operationId: 'PutAttachment',
    },
  })
  .delete('/attachments/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AttachmentsModel.DeleteAttachmentParams,
    headers: AttachmentsModel.DeleteAttachmentHeaders,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Files'],
      summary: 'Delete an Attachment',
      description: 'Delete the Attachment with predefined identifier string.\n',
      operationId: 'DeleteAttachment',
    },
  })
