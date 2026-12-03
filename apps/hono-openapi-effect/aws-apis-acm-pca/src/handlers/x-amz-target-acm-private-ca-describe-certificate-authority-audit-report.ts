import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidArgsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidArnExceptionSchema,
  DescribeCertificateAuthorityAuditReportResponseSchema,
  DescribeCertificateAuthorityAuditReportRequestSchema,
} from '../components'

export const xAmzTargetAcmPrivateCaDescribeCertificateAuthorityAuditReportHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport',
  describeRoute({
    operationId: 'DescribeCertificateAuthorityAuditReport',
    description:
      'Lists information about a specific audit report created by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthorityAuditReport.html">CreateCertificateAuthorityAuditReport</a> action. Audit information is created every time the certificate authority (CA) private key is used. The private key is used when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_IssueCertificate.html">IssueCertificate</a> action or the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_RevokeCertificate.html">RevokeCertificate</a> action. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeCertificateAuthorityAuditReportResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArnException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArnExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidArgsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgsExceptionSchema)),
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
        'x-amz-target': Schema.Literal('ACMPrivateCA.DescribeCertificateAuthorityAuditReport'),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(DescribeCertificateAuthorityAuditReportRequestSchema),
  ),
  (c) => { throw new Error('Not implemented') },
)
