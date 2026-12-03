import { Elysia } from 'elysia'
import {
  AutoRemediationAttemptSecondsSchema,
  AutoRemediationAttemptsSchema,
  BooleanSchema,
  ConfigRuleNameSchema,
  ConfigRuleNamesSchema,
  DescribeRemediationConfigurationsRequestSchema,
  DescribeRemediationConfigurationsResponseSchema,
  ExecutionControlsSchema,
  PercentageSchema,
  RemediationConfigurationSchema,
  RemediationConfigurationsSchema,
  RemediationParameterValueSchema,
  RemediationParametersSchema,
  RemediationTargetTypeSchema,
  ResourceValueSchema,
  ResourceValueTypeSchema,
  SsmControlsSchema,
  StaticParameterValuesSchema,
  StaticValueSchema,
  StringSchema,
  StringWithCharLimit1024Schema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescriberemediationconfigurationsModel } from './model'

export const xAmzTargetStarlingdoveserviceDescriberemediationconfigurations = new Elysia()
  .model({
    AutoRemediationAttemptSeconds: AutoRemediationAttemptSecondsSchema,
    AutoRemediationAttempts: AutoRemediationAttemptsSchema,
    Boolean: BooleanSchema,
    ConfigRuleName: ConfigRuleNameSchema,
    ConfigRuleNames: ConfigRuleNamesSchema,
    DescribeRemediationConfigurationsRequest: DescribeRemediationConfigurationsRequestSchema,
    DescribeRemediationConfigurationsResponse: DescribeRemediationConfigurationsResponseSchema,
    ExecutionControls: ExecutionControlsSchema,
    Percentage: PercentageSchema,
    RemediationConfiguration: RemediationConfigurationSchema,
    RemediationConfigurations: RemediationConfigurationsSchema,
    RemediationParameterValue: RemediationParameterValueSchema,
    RemediationParameters: RemediationParametersSchema,
    RemediationTargetType: RemediationTargetTypeSchema,
    ResourceValue: ResourceValueSchema,
    ResourceValueType: ResourceValueTypeSchema,
    SsmControls: SsmControlsSchema,
    StaticParameterValues: StaticParameterValuesSchema,
    StaticValue: StaticValueSchema,
    String: StringSchema,
    StringWithCharLimit1024: StringWithCharLimit1024Schema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDescriberemediationconfigurationsModel.DescribeRemediationConfigurationsHeaders,
      body: 'DescribeRemediationConfigurationsRequest',
      response: { 200: 'DescribeRemediationConfigurationsResponse' },
      detail: {
        tags: [],
        description: 'Returns the details of one or more remediation configurations.',
        operationId: 'DescribeRemediationConfigurations',
      },
    },
  )
