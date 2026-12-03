import { Elysia } from 'elysia'
import {
  AbilitySchema,
  AttachmentSchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../../components/schemas'
import { AttachmentsListModel } from './model'

export const attachmentsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Attachment: AttachmentSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Sorting: SortingSchema,
  })
  .post('/attachments.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: AttachmentsListModel.attachmentsListBody,
    response: {
      200: AttachmentsListModel.attachmentsListResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: AttachmentsListModel.attachmentsListResponse429,
    },
    detail: {
      tags: ['Attachments'],
      summary: 'List all attachments',
      description:
        'List all attachments in the workspace, optionally filtered by the document or user they are associated with.',
      operationId: 'attachmentsList',
    },
  })
