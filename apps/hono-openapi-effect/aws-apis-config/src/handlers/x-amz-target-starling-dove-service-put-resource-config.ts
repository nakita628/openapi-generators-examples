import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  NoRunningConfigurationRecorderExceptionSchema,
  PutResourceConfigRequestSchema,
  MaxActiveResourcesExceededExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutResourceConfig',
  describeRoute({
    operationId: 'PutResourceConfig',
    description:
      '<p>Records the configuration state for the resource provided in the request. The configuration state of a resource is represented in Config as Configuration Items. Once this API records the configuration item, you can retrieve the list of configuration items for the custom resource type using existing Config APIs. </p> <note> <p>The custom resource type must be registered with CloudFormation. This API accepts the configuration item registered with CloudFormation.</p> <p>When you call this API, Config only stores configuration state of the resource provided in the request. This API does not change or remediate the configuration of the resource. </p> <p>Write-only schema properites are not recorded as part of the published configuration item.</p> </note>',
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
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InsufficientPermissionsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'NoRunningConfigurationRecorderException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoRunningConfigurationRecorderExceptionSchema),
            ),
          },
        },
      },
      '483': {
        description: 'MaxActiveResourcesExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MaxActiveResourcesExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.PutResourceConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutResourceConfigRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
