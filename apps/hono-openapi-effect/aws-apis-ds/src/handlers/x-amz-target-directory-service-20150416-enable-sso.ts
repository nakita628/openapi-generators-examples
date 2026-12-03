import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  AuthenticationFailedExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  EnableSsoResultSchema,
  EnableSsoRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416EnableSsoHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.EnableSso',
  describeRoute({
    operationId: 'EnableSso',
    description:
      'Enables single sign-on for a directory. Single sign-on allows users in your directory to access certain Amazon Web Services services from a computer joined to the directory without having to enter their credentials separately.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EnableSsoResultSchema)),
          },
        },
      },
      '480': {
        description: 'EntityDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EntityDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InsufficientPermissionsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'AuthenticationFailedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AuthenticationFailedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
          },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.EnableSso'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(EnableSsoRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
