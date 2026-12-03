import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  DeleteResourceConfigRequestSchema,
  NoRunningConfigurationRecorderExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteResourceConfig',
  describeRoute({
    operationId: 'DeleteResourceConfig',
    description:
      'Records the configuration state for a custom resource that has been deleted. This API records a new ConfigurationItem with a ResourceDeleted status. You can retrieve the ConfigurationItems recorded for this resource in your Config History. ',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'NoRunningConfigurationRecorderException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoRunningConfigurationRecorderExceptionSchema),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.DeleteResourceConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteResourceConfigRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
