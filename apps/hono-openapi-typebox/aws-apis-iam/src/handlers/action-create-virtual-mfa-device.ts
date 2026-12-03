import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  EntityAlreadyExistsExceptionSchema,
  ConcurrentModificationExceptionSchema,
  TagSchema,
  CreateVirtualMFADeviceResponseSchema,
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

export const actionCreateVirtualMfaDeviceHandler = new Hono()
  .get(
    '/#Action=CreateVirtualMFADevice',
    describeRoute({
      operationId: 'GET_CreateVirtualMFADevice',
      description:
        '<p>Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use <a>EnableMFADevice</a> to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p> <p>For information about the maximum number of MFA devices you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p> <important> <p>The seed information contained in the QR code and the Base32 string should be treated like any other secret access information. In other words, protect the seed information as you would your Amazon Web Services access keys or your passwords. After you provision your virtual device, you should ensure that the information is destroyed following secure procedures.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateVirtualMFADeviceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidInputException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
          },
        },
        '482': {
          description: 'EntityAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConcurrentModificationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Path: Type.Optional(
            Type.String({
              pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
              minLength: 1,
              maxLength: 512,
            }),
          ),
          VirtualMFADeviceName: Type.String({ pattern: '[\\w+=,.@-]+', minLength: 1 }),
          Tags: Type.Optional(Type.Array(TagSchema, { maxItems: 50 })),
          Action: Type.Literal('CreateVirtualMFADevice'),
          Version: Type.Literal('2010-05-08'),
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
    '/#Action=CreateVirtualMFADevice',
    describeRoute({
      operationId: 'POST_CreateVirtualMFADevice',
      description:
        '<p>Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use <a>EnableMFADevice</a> to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p> <p>For information about the maximum number of MFA devices you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p> <important> <p>The seed information contained in the QR code and the Base32 string should be treated like any other secret access information. In other words, protect the seed information as you would your Amazon Web Services access keys or your passwords. After you provision your virtual device, you should ensure that the information is destroyed following secure procedures.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateVirtualMFADeviceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidInputException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
          },
        },
        '482': {
          description: 'EntityAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConcurrentModificationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateVirtualMFADevice'),
          Version: Type.Literal('2010-05-08'),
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
