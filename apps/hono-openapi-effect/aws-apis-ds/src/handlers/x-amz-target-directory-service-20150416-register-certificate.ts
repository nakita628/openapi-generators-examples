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
  RegisterCertificateResultSchema,
  RegisterCertificateRequestSchema,
  InvalidCertificateExceptionSchema,
  CertificateLimitExceededExceptionSchema,
  CertificateAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416RegisterCertificateHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RegisterCertificate',
  describeRoute({
    operationId: 'RegisterCertificate',
    description: 'Registers a certificate for a secure LDAP or client certificate authentication.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RegisterCertificateResultSchema)),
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
        description: 'InvalidCertificateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCertificateExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'CertificateLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CertificateLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'CertificateAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CertificateAlreadyExistsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
          },
        },
      },
      '488': {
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.RegisterCertificate'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RegisterCertificateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
