import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  GetCertificateAuthorityCertificateResponseSchema,
  GetCertificateAuthorityCertificateRequestSchema,
} from '../components'

export const xAmzTargetAcmPrivateCaGetCertificateAuthorityCertificateHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate',
  describeRoute({
    operationId: 'GetCertificateAuthorityCertificate',
    description:
      'Retrieves the certificate and certificate chain for your private certificate authority (CA) or one that has been shared with you. Both the certificate and the chain are base64 PEM-encoded. The chain does not include the CA certificate. Each certificate in the chain signs the one before it. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(GetCertificateAuthorityCertificateResponseSchema),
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
        description: 'InvalidStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidStateExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidArnException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArnExceptionSchema)),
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
        'x-amz-target': Schema.Literal('ACMPrivateCA.GetCertificateAuthorityCertificate'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetCertificateAuthorityCertificateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
