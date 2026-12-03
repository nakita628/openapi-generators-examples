import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  AccessDeniedExceptionSchema,
  RemoveRegionResultSchema,
  RemoveRegionRequestSchema,
} from '../components'

export const xAmzTargetDirectoryService20150416RemoveRegionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RemoveRegion',
  describeRoute({
    operationId: 'RemoveRegion',
    description:
      'Stops all replication and removes the domain controllers from the specified Region. You cannot remove the primary Region with this operation. Instead, use the <code>DeleteDirectory</code> API.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RemoveRegionResultSchema)),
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
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DirectoryService_20150416.RemoveRegion'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RemoveRegionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
