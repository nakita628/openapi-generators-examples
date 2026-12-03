import { Elysia } from 'elysia'
import {
  AttachmentSchema,
  AttachmentPublicSchema,
  AttachmentPublicContentListingSchema,
  AttachmentPublicCreateSchema,
  AttachmentPublicReadSchema,
  AttachmentUrlSchema,
  BunqIdSchema,
  ErrorSchema,
} from '../../components/schemas'
import { AttachmentPublicModel } from './model'

export const attachmentPublic = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    AttachmentPublic: AttachmentPublicSchema,
    AttachmentPublicContentListing: AttachmentPublicContentListingSchema,
    AttachmentPublicCreate: AttachmentPublicCreateSchema,
    AttachmentPublicRead: AttachmentPublicReadSchema,
    AttachmentUrl: AttachmentUrlSchema,
    BunqId: BunqIdSchema,
    Error: ErrorSchema,
  })
  .post('/attachment-public', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AttachmentPublicModel.CREATE_AttachmentPublicHeaders,
    body: 'AttachmentPublic',
    response: {
      200: 'AttachmentPublicCreate',
      400: AttachmentPublicModel.CREATE_AttachmentPublicResponse400,
    },
    detail: {
      tags: ['attachment-public'],
      description:
        'Create a new public attachment. Create a POST request with a payload that contains a binary representation of the file, without any JSON wrapping. Make sure you define the MIME type (i.e. image/jpeg, or image/png) in the Content-Type header. You are required to provide a description of the attachment using the X-Bunq-Attachment-Description header.',
      operationId: 'CREATE_AttachmentPublic',
    },
  })
  .get('/attachment-public/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AttachmentPublicModel.READ_AttachmentPublicParams,
    headers: AttachmentPublicModel.READ_AttachmentPublicHeaders,
    response: {
      200: 'AttachmentPublicRead',
      400: AttachmentPublicModel.READ_AttachmentPublicResponse400,
    },
    detail: {
      tags: ['attachment-public'],
      description:
        "Get a specific attachment's metadata through its UUID. The Content-Type header of the response will describe the MIME type of the attachment file.",
      operationId: 'READ_AttachmentPublic',
    },
  })
  .get('/attachment-public/:attachment-publicUUID/content', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AttachmentPublicModel.List_all_Content_for_AttachmentPublicParams,
    headers: AttachmentPublicModel.List_all_Content_for_AttachmentPublicHeaders,
    response: {
      200: AttachmentPublicModel.List_all_Content_for_AttachmentPublicResponse200,
      400: AttachmentPublicModel.List_all_Content_for_AttachmentPublicResponse400,
    },
    detail: {
      tags: ['content'],
      description: 'Get the raw content of a specific attachment.',
      operationId: 'List_all_Content_for_AttachmentPublic',
    },
  })
