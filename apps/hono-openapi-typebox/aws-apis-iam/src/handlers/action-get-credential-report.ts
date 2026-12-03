import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ServiceFailureExceptionSchema,
  GetCredentialReportResponseSchema,
  CredentialReportNotPresentExceptionSchema,
  CredentialReportExpiredExceptionSchema,
  CredentialReportNotReadyExceptionSchema,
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

export const actionGetCredentialReportHandler = new Hono()
  .get(
    '/#Action=GetCredentialReport',
    describeRoute({
      operationId: 'GET_GetCredentialReport',
      description:
        ' Retrieves a credential report for the Amazon Web Services account. For more information about the credential report, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Getting credential reports</a> in the <i>IAM User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(GetCredentialReportResponseSchema)) },
          },
        },
        '480': {
          description: 'CredentialReportNotPresentException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CredentialReportNotPresentExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'CredentialReportExpiredException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CredentialReportExpiredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CredentialReportNotReadyException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CredentialReportNotReadyExceptionSchema)),
            },
          },
        },
        '483': {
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
          Action: Type.Literal('GetCredentialReport'),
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
    '/#Action=GetCredentialReport',
    describeRoute({
      operationId: 'POST_GetCredentialReport',
      description:
        ' Retrieves a credential report for the Amazon Web Services account. For more information about the credential report, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Getting credential reports</a> in the <i>IAM User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(GetCredentialReportResponseSchema)) },
          },
        },
        '480': {
          description: 'CredentialReportNotPresentException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CredentialReportNotPresentExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'CredentialReportExpiredException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CredentialReportExpiredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CredentialReportNotReadyException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CredentialReportNotReadyExceptionSchema)),
            },
          },
        },
        '483': {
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
          Action: Type.Literal('GetCredentialReport'),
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
