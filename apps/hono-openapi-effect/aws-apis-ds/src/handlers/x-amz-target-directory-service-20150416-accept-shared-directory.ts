import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AcceptSharedDirectoryResultSchema,
  AcceptSharedDirectoryRequestSchema,
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  DirectoryAlreadySharedExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416AcceptSharedDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory',
  describeRoute({
    operationId: 'AcceptSharedDirectory',
    description:
      'Accepts a directory sharing request that was sent from the directory owner account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AcceptSharedDirectoryResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'EntityDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EntityDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DirectoryAlreadySharedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectoryAlreadySharedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.AcceptSharedDirectory'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AcceptSharedDirectoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
