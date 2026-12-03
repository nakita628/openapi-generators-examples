import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  ThrottledExceptionSchema,
  ResourceNotFoundExceptionSchema,
  VerifySMSSandboxPhoneNumberResultSchema,
  VerificationExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(VerifySMSSandboxPhoneNumberResultSchema)),
            },
          },
        },
        '480': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'VerificationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(VerificationExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottledException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ThrottledExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          PhoneNumber: Type.String({ pattern: '^(\\+[0-9]{8,}|[0-9]{0,9})$', maxLength: 20 }),
          OneTimePassword: Type.String({
            pattern: '^[0-9]+$',
            minLength: 5,
            maxLength: 8,
            description:
              'String of Origination/Destination address including phone numbers and email addresses',
          }),
          Action: Type.Literal('VerifySMSSandboxPhoneNumber'),
          Version: Type.Literal('2010-03-31'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(VerifySMSSandboxPhoneNumberResultSchema)),
            },
          },
        },
        '480': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'VerificationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(VerificationExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottledException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ThrottledExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('VerifySMSSandboxPhoneNumber'),
          Version: Type.Literal('2010-03-31'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
