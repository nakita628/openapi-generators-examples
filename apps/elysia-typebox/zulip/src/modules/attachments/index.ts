import { Elysia } from 'elysia'
import {
  AttachmentSchema,
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { AttachmentsModel } from './model'

export const attachments = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .get('/attachments', () => { throw new Error('Not implemented') }, {
    response: { 200: AttachmentsModel.getAttachmentsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get attachments',
      description: 'Fetch metadata on files uploaded by the requesting user.\n',
      operationId: 'get-attachments',
    },
  })
  .delete('/attachments/:attachment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AttachmentsModel.removeAttachmentParams,
    response: {
      200: 'JsonSuccess',
      400: AttachmentsModel.removeAttachmentResponse400,
      401: AttachmentsModel.removeAttachmentResponse401,
    },
    detail: {
      tags: ['users'],
      summary: 'Delete an attachment',
      description:
        'Delete an uploaded file given its attachment ID.\n\nNote that uploaded files that have been referenced in at least\none message are automatically deleted once the last message\ncontaining a link to them is deleted (whether directly or via\na [message retention policy](/help/message-retention-policy)).\n\nUploaded files that are never used in a message are\nautomatically deleted a few weeks after being uploaded.\n\nAttachment IDs can be contained from [GET /attachments](/api/get-attachments).\n',
      operationId: 'remove-attachment',
    },
  })
