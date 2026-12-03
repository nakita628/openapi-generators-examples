import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  ThrottledExceptionSchema,
  ResourceNotFoundExceptionSchema,
  VerifySMSSandboxPhoneNumberResultSchema,
  VerificationExceptionSchema,
} from '../components'

export const actionVerifySmsSandboxPhoneNumberHandler = new Hono()
  .get(
    '/#Action=VerifySMSSandboxPhoneNumber',
    describeRoute({
      operationId: 'GET_VerifySMSSandboxPhoneNumber',
      description:
        '<p>Verifies a destination phone number with a one-time password (OTP) for the calling Amazon Web Services account.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(VerifySMSSandboxPhoneNumberResultSchema) } },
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
          description: 'VerificationException',
          content: { 'text/xml': { schema: resolver(VerificationExceptionSchema) } },
        },
        '485': {
          description: 'ThrottledException',
          content: { 'text/xml': { schema: resolver(ThrottledExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
        OneTimePassword: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(5), v.maxCodePoints(8)),
          v.description(
            'String of Origination/Destination address including phone numbers and email addresses',
          ),
        ),
        Action: v.literal('VerifySMSSandboxPhoneNumber'),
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
    '/#Action=VerifySMSSandboxPhoneNumber',
    describeRoute({
      operationId: 'POST_VerifySMSSandboxPhoneNumber',
      description:
        '<p>Verifies a destination phone number with a one-time password (OTP) for the calling Amazon Web Services account.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(VerifySMSSandboxPhoneNumberResultSchema) } },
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
          description: 'VerificationException',
          content: { 'text/xml': { schema: resolver(VerificationExceptionSchema) } },
        },
        '485': {
          description: 'ThrottledException',
          content: { 'text/xml': { schema: resolver(ThrottledExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('VerifySMSSandboxPhoneNumber'),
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
