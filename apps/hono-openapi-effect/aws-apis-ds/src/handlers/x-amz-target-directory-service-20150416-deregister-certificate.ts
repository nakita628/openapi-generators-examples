import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  DeregisterCertificateResultSchema,
  DeregisterCertificateRequestSchema,
  CertificateDoesNotExistExceptionSchema,
  CertificateInUseExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DeregisterCertificateHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate',
  describeRoute({
    operationId: 'DeregisterCertificate',
    description:
      'Deletes from the system the certificate that was registered for secure LDAP or client certificate authentication.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeregisterCertificateResultSchema)),
          },
        },
      },
      '480': {
        description: 'DirectoryUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectoryUnavailableExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DirectoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'CertificateDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CertificateDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'CertificateInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CertificateInUseExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.DeregisterCertificate'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeregisterCertificateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
