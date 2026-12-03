import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  PutRetentionConfigurationResponseSchema,
  PutRetentionConfigurationRequestSchema,
  MaxNumberOfRetentionConfigurationsExceededExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServicePutRetentionConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration',
  describeRoute({
    operationId: 'PutRetentionConfiguration',
    description:
      '<p>Creates and updates the retention configuration with details about retention period (number of days) that Config stores your historical information. The API creates the <code>RetentionConfiguration</code> object and names the object as <b>default</b>. When you have a <code>RetentionConfiguration</code> object named <b>default</b>, calling the API modifies the default object. </p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutRetentionConfigurationResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'MaxNumberOfRetentionConfigurationsExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(MaxNumberOfRetentionConfigurationsExceededExceptionSchema),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.PutRetentionConfiguration'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutRetentionConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
