import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  InvalidTargetExceptionSchema,
  UnshareDirectoryResultSchema,
  UnshareDirectoryRequestSchema,
  DirectoryNotSharedExceptionSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416UnshareDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.UnshareDirectory',
  describeRoute({
    operationId: 'UnshareDirectory',
    description: 'Stops the directory sharing between the directory owner and consumer accounts. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnshareDirectoryResultSchema)),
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
        description: 'InvalidTargetException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTargetExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DirectoryNotSharedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectoryNotSharedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.UnshareDirectory'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UnshareDirectoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
