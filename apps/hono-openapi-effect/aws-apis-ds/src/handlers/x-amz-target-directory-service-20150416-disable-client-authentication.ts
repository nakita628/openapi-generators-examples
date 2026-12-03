import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  AccessDeniedExceptionSchema,
  DisableClientAuthenticationResultSchema,
  DisableClientAuthenticationRequestSchema,
  InvalidClientAuthStatusExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416DisableClientAuthenticationHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication',
  describeRoute({
    operationId: 'DisableClientAuthentication',
    description: 'Disables alternative client authentication methods for the specified directory. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DisableClientAuthenticationResultSchema)),
          },
        },
      },
      '480': {
        description: 'DirectoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidClientAuthStatusException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidClientAuthStatusExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
          },
        },
      },
      '485': {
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.DisableClientAuthentication'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DisableClientAuthenticationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
