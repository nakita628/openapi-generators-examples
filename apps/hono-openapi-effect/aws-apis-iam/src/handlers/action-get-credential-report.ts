import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceFailureExceptionSchema,
  GetCredentialReportResponseSchema,
  CredentialReportNotPresentExceptionSchema,
  CredentialReportExpiredExceptionSchema,
  CredentialReportNotReadyExceptionSchema,
} from '../components'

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
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GetCredentialReportResponseSchema)),
            },
          },
        },
        '480': {
          description: 'CredentialReportNotPresentException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CredentialReportNotPresentExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'CredentialReportExpiredException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CredentialReportExpiredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CredentialReportNotReadyException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CredentialReportNotReadyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetCredentialReport'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    ),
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
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(GetCredentialReportResponseSchema)),
            },
          },
        },
        '480': {
          description: 'CredentialReportNotPresentException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CredentialReportNotPresentExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'CredentialReportExpiredException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CredentialReportExpiredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CredentialReportNotReadyException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CredentialReportNotReadyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetCredentialReport'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
