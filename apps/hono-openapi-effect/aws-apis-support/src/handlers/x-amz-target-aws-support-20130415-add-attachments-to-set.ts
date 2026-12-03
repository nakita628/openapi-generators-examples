import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AddAttachmentsToSetResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'AttachmentSetIdNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AttachmentSetIdNotFoundSchema)),
          },
        },
      },
      '482': {
        description: 'AttachmentSetExpired',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AttachmentSetExpiredSchema)),
          },
        },
      },
      '483': {
        description: 'AttachmentSetSizeLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AttachmentSetSizeLimitExceededSchema)),
          },
        },
      },
      '484': {
        description: 'AttachmentLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AttachmentLimitExceededSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSSupport_20130415.AddAttachmentsToSet'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AddAttachmentsToSetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
