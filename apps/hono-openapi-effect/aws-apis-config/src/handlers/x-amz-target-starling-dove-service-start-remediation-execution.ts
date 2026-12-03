import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchRemediationConfigurationExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  StartRemediationExecutionResponseSchema,
  StartRemediationExecutionRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceStartRemediationExecutionHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.StartRemediationExecution',
  describeRoute({
    operationId: 'StartRemediationExecution',
    description:
      '<p>Runs an on-demand remediation for the specified Config rules against the last known remediation configuration. It runs an execution against the current state of your resources. Remediation execution is asynchronous.</p> <p>You can specify up to 100 resource keys per request. An existing StartRemediationExecution call for the specified resource keys must complete before you can call the API again.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartRemediationExecutionResponseSchema)),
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
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InsufficientPermissionsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'NoSuchRemediationConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoSuchRemediationConfigurationExceptionSchema),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.StartRemediationExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartRemediationExecutionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
