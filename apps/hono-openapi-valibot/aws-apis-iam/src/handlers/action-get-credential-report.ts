import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'text/xml': { schema: resolver(GetCredentialReportResponseSchema) } },
        },
        '480': {
          description: 'CredentialReportNotPresentException',
          content: { 'text/xml': { schema: resolver(CredentialReportNotPresentExceptionSchema) } },
        },
        '481': {
          description: 'CredentialReportExpiredException',
          content: { 'text/xml': { schema: resolver(CredentialReportExpiredExceptionSchema) } },
        },
        '482': {
          description: 'CredentialReportNotReadyException',
          content: { 'text/xml': { schema: resolver(CredentialReportNotReadyExceptionSchema) } },
        },
        '483': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('GetCredentialReport'), Version: v.literal('2010-05-08') }),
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
    '/#Action=GetCredentialReport',
    describeRoute({
      operationId: 'POST_GetCredentialReport',
      description:
        ' Retrieves a credential report for the Amazon Web Services account. For more information about the credential report, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/credential-reports.html">Getting credential reports</a> in the <i>IAM User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetCredentialReportResponseSchema) } },
        },
        '480': {
          description: 'CredentialReportNotPresentException',
          content: { 'text/xml': { schema: resolver(CredentialReportNotPresentExceptionSchema) } },
        },
        '481': {
          description: 'CredentialReportExpiredException',
          content: { 'text/xml': { schema: resolver(CredentialReportExpiredExceptionSchema) } },
        },
        '482': {
          description: 'CredentialReportNotReadyException',
          content: { 'text/xml': { schema: resolver(CredentialReportNotReadyExceptionSchema) } },
        },
        '483': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('GetCredentialReport'), Version: v.literal('2010-05-08') }),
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
