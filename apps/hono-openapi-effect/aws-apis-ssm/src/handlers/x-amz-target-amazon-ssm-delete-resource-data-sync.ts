import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  ResourceDataSyncInvalidConfigurationExceptionSchema,
  DeleteResourceDataSyncResultSchema,
  DeleteResourceDataSyncRequestSchema,
  ResourceDataSyncNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteResourceDataSyncHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteResourceDataSync',
  describeRoute({
    operationId: 'DeleteResourceDataSync',
    description:
      "Deletes a resource data sync configuration. After the configuration is deleted, changes to data on managed nodes are no longer synced to or from the target. Deleting a sync configuration doesn't delete data.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteResourceDataSyncResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceDataSyncNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceDataSyncNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceDataSyncInvalidConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ResourceDataSyncInvalidConfigurationExceptionSchema),
            ),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DeleteResourceDataSync'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteResourceDataSyncRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
