import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  ThrottledExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListSMSSandboxPhoneNumbersResultSchema,
} from '../components'

export const actionListSmsSandboxPhoneNumbersHandler = new Hono()
  .get(
    '/#Action=ListSMSSandboxPhoneNumbers',
    describeRoute({
      operationId: 'GET_ListSMSSandboxPhoneNumbers',
      description:
        '<p>Lists the calling Amazon Web Services account\'s current verified and pending destination phone numbers in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListSMSSandboxPhoneNumbersResultSchema) } },
        },
        '480': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '481': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledException',
          content: { 'text/xml': { schema: resolver(ThrottledExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        Action: v.literal('ListSMSSandboxPhoneNumbers'),
        Version: v.literal('2010-03-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListSMSSandboxPhoneNumbers',
    describeRoute({
      operationId: 'POST_ListSMSSandboxPhoneNumbers',
      description:
        '<p>Lists the calling Amazon Web Services account\'s current verified and pending destination phone numbers in the SMS sandbox.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListSMSSandboxPhoneNumbersResultSchema) } },
        },
        '480': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '481': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledException',
          content: { 'text/xml': { schema: resolver(ThrottledExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListSMSSandboxPhoneNumbers'),
        Version: v.literal('2010-03-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
