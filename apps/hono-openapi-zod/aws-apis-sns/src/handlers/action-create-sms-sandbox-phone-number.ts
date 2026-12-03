import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  ThrottledExceptionSchema,
  CreateSMSSandboxPhoneNumberResultSchema,
  OptedOutExceptionSchema,
  UserErrorExceptionSchema,
} from '../components'

export const actionCreateSmsSandboxPhoneNumberHandler = new Hono()
  .get(
    '/#Action=CreateSMSSandboxPhoneNumber',
    describeRoute({
      operationId: 'GET_CreateSMSSandboxPhoneNumber',
      description:
        '<p>Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateSMSSandboxPhoneNumberResultSchema) } },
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
          description: 'OptedOutException',
          content: { 'text/xml': { schema: resolver(OptedOutExceptionSchema) } },
        },
        '484': {
          description: 'UserErrorException',
          content: { 'text/xml': { schema: resolver(UserErrorExceptionSchema) } },
        },
        '485': {
          description: 'ThrottledException',
          content: { 'text/xml': { schema: resolver(ThrottledExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        PhoneNumber: z
          .string()
          .regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
          .max(20),
        LanguageCode: z
          .enum([
            'en-US',
            'en-GB',
            'es-419',
            'es-ES',
            'de-DE',
            'fr-CA',
            'fr-FR',
            'it-IT',
            'ja-JP',
            'pt-BR',
            'kr-KR',
            'zh-CN',
            'zh-TW',
          ])
          .meta({ description: 'Supported language code for sending OTP message' })
          .exactOptional(),
        Action: z.literal('CreateSMSSandboxPhoneNumber'),
        Version: z.literal('2010-03-31'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateSMSSandboxPhoneNumber',
    describeRoute({
      operationId: 'POST_CreateSMSSandboxPhoneNumber',
      description:
        '<p>Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number.</p> <p>When you start using Amazon SNS to send SMS messages, your Amazon Web Services account is in the <i>SMS sandbox</i>. The SMS sandbox provides a safe environment for you to try Amazon SNS features without risking your reputation as an SMS sender. While your Amazon Web Services account is in the SMS sandbox, you can use all of the features of Amazon SNS. However, you can send SMS messages only to verified destination phone numbers. For more information, including how to move out of the sandbox to send messages without restrictions, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">SMS sandbox</a> in the <i>Amazon SNS Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateSMSSandboxPhoneNumberResultSchema) } },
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
          description: 'OptedOutException',
          content: { 'text/xml': { schema: resolver(OptedOutExceptionSchema) } },
        },
        '484': {
          description: 'UserErrorException',
          content: { 'text/xml': { schema: resolver(UserErrorExceptionSchema) } },
        },
        '485': {
          description: 'ThrottledException',
          content: { 'text/xml': { schema: resolver(ThrottledExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('CreateSMSSandboxPhoneNumber'),
        Version: z.literal('2010-03-31'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
