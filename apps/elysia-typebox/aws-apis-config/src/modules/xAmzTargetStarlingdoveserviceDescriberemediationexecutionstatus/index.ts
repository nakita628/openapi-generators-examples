import { Elysia } from 'elysia'
import {
  ConfigRuleNameSchema,
  DateSchema,
  DescribeRemediationExecutionStatusRequestSchema,
  DescribeRemediationExecutionStatusResponseSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LimitSchema,
  NoSuchRemediationConfigurationExceptionSchema,
  RemediationExecutionStateSchema,
  RemediationExecutionStatusSchema,
  RemediationExecutionStatusesSchema,
  RemediationExecutionStepSchema,
  RemediationExecutionStepStateSchema,
  RemediationExecutionStepsSchema,
  ResourceIdSchema,
  ResourceKeySchema,
  ResourceKeysSchema,
  ResourceTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescriberemediationexecutionstatusModel } from './model'

export const xAmzTargetStarlingdoveserviceDescriberemediationexecutionstatus = new Elysia()
  .model({
    ConfigRuleName: ConfigRuleNameSchema,
    Date: DateSchema,
    DescribeRemediationExecutionStatusRequest: DescribeRemediationExecutionStatusRequestSchema,
    DescribeRemediationExecutionStatusResponse: DescribeRemediationExecutionStatusResponseSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    Limit: LimitSchema,
    NoSuchRemediationConfigurationException: NoSuchRemediationConfigurationExceptionSchema,
    RemediationExecutionState: RemediationExecutionStateSchema,
    RemediationExecutionStatus: RemediationExecutionStatusSchema,
    RemediationExecutionStatuses: RemediationExecutionStatusesSchema,
    RemediationExecutionStep: RemediationExecutionStepSchema,
    RemediationExecutionStepState: RemediationExecutionStepStateSchema,
    RemediationExecutionSteps: RemediationExecutionStepsSchema,
    ResourceId: ResourceIdSchema,
    ResourceKey: ResourceKeySchema,
    ResourceKeys: ResourceKeysSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescriberemediationexecutionstatusModel.DescribeRemediationExecutionStatusQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescriberemediationexecutionstatusModel.DescribeRemediationExecutionStatusHeaders,
      body: 'DescribeRemediationExecutionStatusRequest',
      response: {
        200: 'DescribeRemediationExecutionStatusResponse',
        480: 'NoSuchRemediationConfigurationException',
        481: 'InvalidNextTokenException',
        482: 'InvalidParameterValueException',
      },
      detail: {
        tags: [],
        description:
          'Provides a detailed view of a Remediation Execution for a set of resources including state, timestamps for when steps for the remediation execution occur, and any error messages for steps that have failed. When you specify the limit and the next token, you receive a paginated response.',
        operationId: 'DescribeRemediationExecutionStatus',
      },
    },
  )
