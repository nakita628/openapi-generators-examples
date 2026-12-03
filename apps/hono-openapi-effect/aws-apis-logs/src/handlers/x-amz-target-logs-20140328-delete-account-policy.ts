import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationAbortedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  DeleteAccountPolicyRequestSchema,
} from '../components'

export const xAmzTargetLogs20140328DeleteAccountPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DeleteAccountPolicy',
  describeRoute({
    operationId: 'DeleteAccountPolicy',
    description:
      '<p>Deletes a CloudWatch Logs account policy.</p> <p>To use this operation, you must be signed on with the <code>logs:DeleteDataProtectionPolicy</code> and <code>logs:DeleteAccountPolicy</code> permissions.</p>',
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
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OperationAbortedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationAbortedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('Logs_20140328.DeleteAccountPolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteAccountPolicyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
