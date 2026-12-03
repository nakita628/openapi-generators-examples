import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(StartRemediationExecutionResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': { schema: resolver(InsufficientPermissionsExceptionSchema) },
        },
      },
      '482': {
        description: 'NoSuchRemediationConfigurationException',
        content: {
          'application/json': { schema: resolver(NoSuchRemediationConfigurationExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.StartRemediationExecution'",
    }),
  ),
  validator('json', StartRemediationExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
