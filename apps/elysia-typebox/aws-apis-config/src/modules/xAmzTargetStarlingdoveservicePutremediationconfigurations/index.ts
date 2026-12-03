import { Elysia } from 'elysia'
import {
  AutoRemediationAttemptSecondsSchema,
  AutoRemediationAttemptsSchema,
  BooleanSchema,
  ConfigRuleNameSchema,
  ExecutionControlsSchema,
  FailedRemediationBatchSchema,
  FailedRemediationBatchesSchema,
  InsufficientPermissionsExceptionSchema,
  InvalidParameterValueExceptionSchema,
  PercentageSchema,
  PutRemediationConfigurationsRequestSchema,
  PutRemediationConfigurationsResponseSchema,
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
import { XAmzTargetStarlingdoveservicePutremediationconfigurationsModel } from './model'

export const xAmzTargetStarlingdoveservicePutremediationconfigurations = new Elysia()
  .model({
    AutoRemediationAttemptSeconds: AutoRemediationAttemptSecondsSchema,
    AutoRemediationAttempts: AutoRemediationAttemptsSchema,
    Boolean: BooleanSchema,
    ConfigRuleName: ConfigRuleNameSchema,
    ExecutionControls: ExecutionControlsSchema,
    FailedRemediationBatch: FailedRemediationBatchSchema,
    FailedRemediationBatches: FailedRemediationBatchesSchema,
    InsufficientPermissionsException: InsufficientPermissionsExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    Percentage: PercentageSchema,
    PutRemediationConfigurationsRequest: PutRemediationConfigurationsRequestSchema,
    PutRemediationConfigurationsResponse: PutRemediationConfigurationsResponseSchema,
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
    '/#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveservicePutremediationconfigurationsModel.PutRemediationConfigurationsHeaders,
      body: 'PutRemediationConfigurationsRequest',
      response: {
        200: 'PutRemediationConfigurationsResponse',
        480: 'InsufficientPermissionsException',
        481: 'InvalidParameterValueException',
      },
      detail: {
        tags: [],
        description:
          '<p>Adds or updates the remediation configuration with a specific Config rule with the selected target or action. The API creates the <code>RemediationConfiguration</code> object for the Config rule. The Config rule must already exist for you to add a remediation configuration. The target (SSM document) must exist and have permissions to use the target. </p> <note> <p>If you make backward incompatible changes to the SSM document, you must call this again to ensure the remediations can run.</p> <p>This API does not support adding remediation configurations for service-linked Config Rules such as Organization Config rules, the rules deployed by conformance packs, and rules deployed by Amazon Web Services Security Hub.</p> </note> <note> <p>For manual remediation configuration, you need to provide a value for <code>automationAssumeRole</code> or use a value in the <code>assumeRole</code>field to remediate your resources. The SSM automation document can use either as long as it maps to a valid parameter.</p> <p>However, for automatic remediation configuration, the only valid <code>assumeRole</code> field value is <code>AutomationAssumeRole</code> and you need to provide a value for <code>AutomationAssumeRole</code> to remediate your resources.</p> </note>',
        operationId: 'PutRemediationConfigurations',
      },
    },
  )
