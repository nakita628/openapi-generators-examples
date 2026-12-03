import { Elysia } from 'elysia'
import {
  AddAttachmentsToSetRequestSchema,
  AddAttachmentsToSetResponseSchema,
  AttachmentSchema,
  AttachmentLimitExceededSchema,
  AttachmentSetExpiredSchema,
  AttachmentSetIdSchema,
  AttachmentSetIdNotFoundSchema,
  AttachmentSetSizeLimitExceededSchema,
  AttachmentsSchema,
  DataSchema,
  ExpiryTimeSchema,
  FileNameSchema,
  InternalServerErrorSchema,
} from '../../components/schemas'
import { XAmzTargetAwssupport20130415AddattachmentstosetModel } from './model'

export const xAmzTargetAwssupport20130415Addattachmentstoset = new Elysia()
  .model({
    AddAttachmentsToSetRequest: AddAttachmentsToSetRequestSchema,
    AddAttachmentsToSetResponse: AddAttachmentsToSetResponseSchema,
    Attachment: AttachmentSchema,
    AttachmentLimitExceeded: AttachmentLimitExceededSchema,
    AttachmentSetExpired: AttachmentSetExpiredSchema,
    AttachmentSetId: AttachmentSetIdSchema,
    AttachmentSetIdNotFound: AttachmentSetIdNotFoundSchema,
    AttachmentSetSizeLimitExceeded: AttachmentSetSizeLimitExceededSchema,
    Attachments: AttachmentsSchema,
    Data: DataSchema,
    ExpiryTime: ExpiryTimeSchema,
    FileName: FileNameSchema,
    InternalServerError: InternalServerErrorSchema,
  })
  .post('/#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwssupport20130415AddattachmentstosetModel.AddAttachmentsToSetHeaders,
    body: 'AddAttachmentsToSetRequest',
    response: {
      200: 'AddAttachmentsToSetResponse',
      480: 'InternalServerError',
      481: 'AttachmentSetIdNotFound',
      482: 'AttachmentSetExpired',
      483: 'AttachmentSetSizeLimitExceeded',
      484: 'AttachmentLimitExceeded',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds one or more attachments to an attachment set. </p> <p>An attachment set is a temporary container for attachments that you add to a case or case communication. The set is available for 1 hour after it\'s created. The <code>expiryTime</code> returned in the response is when the set expires. </p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
      operationId: 'AddAttachmentsToSet',
    },
  })
