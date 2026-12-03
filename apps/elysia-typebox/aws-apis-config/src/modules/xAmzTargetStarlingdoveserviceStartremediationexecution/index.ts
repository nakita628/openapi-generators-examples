import { Elysia } from 'elysia'
import {
  ConfigRuleNameSchema,
  InsufficientPermissionsExceptionSchema,
  InvalidParameterValueExceptionSchema,
  NoSuchRemediationConfigurationExceptionSchema,
  ResourceIdSchema,
  ResourceKeySchema,
  ResourceKeysSchema,
  ResourceTypeSchema,
  StartRemediationExecutionRequestSchema,
  StartRemediationExecutionResponseSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceStartremediationexecutionModel } from './model'

export const xAmzTargetStarlingdoveserviceStartremediationexecution = new Elysia()
  .model({
    ConfigRuleName: ConfigRuleNameSchema,
    InsufficientPermissionsException: InsufficientPermissionsExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NoSuchRemediationConfigurationException: NoSuchRemediationConfigurationExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceKey: ResourceKeySchema,
    ResourceKeys: ResourceKeysSchema,
    ResourceType: ResourceTypeSchema,
    StartRemediationExecutionRequest: StartRemediationExecutionRequestSchema,
    StartRemediationExecutionResponse: StartRemediationExecutionResponseSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.StartRemediationExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetStarlingdoveserviceStartremediationexecutionModel.StartRemediationExecutionHeaders,
    body: 'StartRemediationExecutionRequest',
    response: {
      200: 'StartRemediationExecutionResponse',
      480: 'InvalidParameterValueException',
      481: 'InsufficientPermissionsException',
      482: 'NoSuchRemediationConfigurationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Runs an on-demand remediation for the specified Config rules against the last known remediation configuration. It runs an execution against the current state of your resources. Remediation execution is asynchronous.</p> <p>You can specify up to 100 resource keys per request. An existing StartRemediationExecution call for the specified resource keys must complete before you can call the API again.</p>',
      operationId: 'StartRemediationExecution',
    },
  })
