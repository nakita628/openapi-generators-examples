import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationAbortedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  DeleteDataProtectionPolicyRequestSchema,
} from '../components'

export const xAmzTargetLogs20140328DeleteDataProtectionPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy',
  describeRoute({
    operationId: 'DeleteDataProtectionPolicy',
    description:
      '<p>Deletes the data protection policy from the specified log group. </p> <p>For more information about data protection policies, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDataProtectionPolicy.html">PutDataProtectionPolicy</a>.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'OperationAbortedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationAbortedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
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
        'x-amz-target': Schema.Literal('Logs_20140328.DeleteDataProtectionPolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteDataProtectionPolicyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
