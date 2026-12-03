import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(DescribeCertificateAuthorityAuditReportResponseSchema),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArnException',
        content: { 'application/json': { schema: resolver(InvalidArnExceptionSchema) } },
      },
      '482': {
        description: 'InvalidArgsException',
        content: { 'application/json': { schema: resolver(InvalidArgsExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ACMPrivateCA.DescribeCertificateAuthorityAuditReport'",
    }),
  ),
  validator('json', DescribeCertificateAuthorityAuditReportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
