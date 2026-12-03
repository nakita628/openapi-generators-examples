import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(AddCommunicationToCaseResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'CaseIdNotFound',
        content: { 'application/json': { schema: resolver(CaseIdNotFoundSchema) } },
      },
      '482': {
        description: 'AttachmentSetIdNotFound',
        content: { 'application/json': { schema: resolver(AttachmentSetIdNotFoundSchema) } },
      },
      '483': {
        description: 'AttachmentSetExpired',
        content: { 'application/json': { schema: resolver(AttachmentSetExpiredSchema) } },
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
      'x-amz-target': z.literal('AWSSupport_20130415.AddCommunicationToCase'),
    }),
  ),
  validator('json', AddCommunicationToCaseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
