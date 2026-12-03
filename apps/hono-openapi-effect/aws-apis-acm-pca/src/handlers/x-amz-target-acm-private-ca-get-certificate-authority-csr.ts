import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RequestInProgressExceptionSchema,
  RequestFailedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  GetCertificateAuthorityCsrResponseSchema,
  GetCertificateAuthorityCsrRequestSchema,
} from '../components'

export const xAmzTargetAcmPrivateCaGetCertificateAuthorityCsrHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr',
  describeRoute({
    operationId: 'GetCertificateAuthorityCsr',
    description:
      'Retrieves the certificate signing request (CSR) for your private certificate authority (CA). The CSR is created when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. Sign the CSR with your Amazon Web Services Private CA-hosted or on-premises root or subordinate CA. Then import the signed certificate back into Amazon Web Services Private CA by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ImportCertificateAuthorityCertificate.html">ImportCertificateAuthorityCertificate</a> action. The CSR is returned as a base64 PEM-encoded string. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetCertificateAuthorityCsrResponseSchema)),
          },
        },
      },
      '480': {
        description: 'RequestInProgressException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RequestInProgressExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'RequestFailedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RequestFailedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidArnException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArnExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidStateExceptionSchema)),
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
        'x-amz-target': Schema.Literal('ACMPrivateCA.GetCertificateAuthorityCsr'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetCertificateAuthorityCsrRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
