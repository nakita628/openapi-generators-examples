import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  AttachmentSetIdNotFoundSchema,
  AttachmentSetExpiredSchema,
  AddCommunicationToCaseResponseSchema,
  AddCommunicationToCaseRequestSchema,
  CaseIdNotFoundSchema,
} from '../components'

export const xAmzTargetAwsSupport20130415AddCommunicationToCaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase',
  describeRoute({
    operationId: 'AddCommunicationToCase',
    description:
      '<p>Adds additional customer communication to an Amazon Web Services Support case. Use the <code>caseId</code> parameter to identify the case to which to add communication. You can list a set of email addresses to copy on the communication by using the <code>ccEmailAddresses</code> parameter. The <code>communicationBody</code> value contains the text of the communication.</p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AddCommunicationToCaseResponseSchema)),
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
        description: 'CaseIdNotFound',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(CaseIdNotFoundSchema)) },
        },
      },
      '482': {
        description: 'AttachmentSetIdNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AttachmentSetIdNotFoundSchema)),
          },
        },
      },
      '483': {
        description: 'AttachmentSetExpired',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AttachmentSetExpiredSchema)),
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
        'x-amz-target': Schema.Literal('AWSSupport_20130415.AddCommunicationToCase'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AddCommunicationToCaseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
