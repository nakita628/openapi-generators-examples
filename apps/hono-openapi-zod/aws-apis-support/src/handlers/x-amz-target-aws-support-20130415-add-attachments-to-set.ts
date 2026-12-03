import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddAttachmentsToSetResponseSchema,
  AddAttachmentsToSetRequestSchema,
  InternalServerErrorSchema,
  AttachmentSetIdNotFoundSchema,
  AttachmentSetExpiredSchema,
  AttachmentSetSizeLimitExceededSchema,
  AttachmentLimitExceededSchema,
} from '../components'

export const xAmzTargetAwsSupport20130415AddAttachmentsToSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet',
  describeRoute({
    operationId: 'AddAttachmentsToSet',
    description:
      '<p>Adds one or more attachments to an attachment set. </p> <p>An attachment set is a temporary container for attachments that you add to a case or case communication. The set is available for 1 hour after it\'s created. The <code>expiryTime</code> returned in the response is when the set expires. </p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AddAttachmentsToSetResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'AttachmentSetIdNotFound',
        content: { 'application/json': { schema: resolver(AttachmentSetIdNotFoundSchema) } },
      },
      '482': {
        description: 'AttachmentSetExpired',
        content: { 'application/json': { schema: resolver(AttachmentSetExpiredSchema) } },
      },
      '483': {
        description: 'AttachmentSetSizeLimitExceeded',
        content: { 'application/json': { schema: resolver(AttachmentSetSizeLimitExceededSchema) } },
      },
      '484': {
        description: 'AttachmentLimitExceeded',
        content: { 'application/json': { schema: resolver(AttachmentLimitExceededSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSupport_20130415.AddAttachmentsToSet'),
    }),
  ),
  validator('json', AddAttachmentsToSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
