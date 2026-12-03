import { Elysia } from 'elysia'
import {
  AutoScalingPolicyDescriptionSchema,
  AutoScalingPolicyDescriptionListSchema,
  AutoScalingPolicyNameSchema,
  AutoScalingSettingsDescriptionSchema,
  AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema,
  BillingModeSchema,
  BillingModeSummarySchema,
  BooleanObjectSchema,
  DateSchema,
  DescribeGlobalTableSettingsInputSchema,
  DescribeGlobalTableSettingsOutputSchema,
  DoubleObjectSchema,
  GlobalTableNotFoundExceptionSchema,
  IndexNameSchema,
  IndexStatusSchema,
  IntegerObjectSchema,
  InternalServerErrorSchema,
  NonNegativeLongObjectSchema,
  PositiveLongObjectSchema,
  RegionNameSchema,
  ReplicaGlobalSecondaryIndexSettingsDescriptionSchema,
  ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema,
  ReplicaSettingsDescriptionSchema,
  ReplicaSettingsDescriptionListSchema,
  ReplicaStatusSchema,
  StringSchema,
  TableClassSchema,
  TableClassSummarySchema,
  TableNameSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810DescribeglobaltablesettingsModel } from './model'

export const xAmzTargetDynamodb20120810Describeglobaltablesettings = new Elysia()
  .model({
    AutoScalingPolicyDescription: AutoScalingPolicyDescriptionSchema,
    AutoScalingPolicyDescriptionList: AutoScalingPolicyDescriptionListSchema,
    AutoScalingPolicyName: AutoScalingPolicyNameSchema,
    AutoScalingSettingsDescription: AutoScalingSettingsDescriptionSchema,
    AutoScalingTargetTrackingScalingPolicyConfigurationDescription:
      AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema,
    BillingMode: BillingModeSchema,
    BillingModeSummary: BillingModeSummarySchema,
    BooleanObject: BooleanObjectSchema,
    Date: DateSchema,
    DescribeGlobalTableSettingsInput: DescribeGlobalTableSettingsInputSchema,
    DescribeGlobalTableSettingsOutput: DescribeGlobalTableSettingsOutputSchema,
    DoubleObject: DoubleObjectSchema,
    GlobalTableNotFoundException: GlobalTableNotFoundExceptionSchema,
    IndexName: IndexNameSchema,
    IndexStatus: IndexStatusSchema,
    IntegerObject: IntegerObjectSchema,
    InternalServerError: InternalServerErrorSchema,
    NonNegativeLongObject: NonNegativeLongObjectSchema,
    PositiveLongObject: PositiveLongObjectSchema,
    RegionName: RegionNameSchema,
    ReplicaGlobalSecondaryIndexSettingsDescription:
      ReplicaGlobalSecondaryIndexSettingsDescriptionSchema,
    ReplicaGlobalSecondaryIndexSettingsDescriptionList:
      ReplicaGlobalSecondaryIndexSettingsDescriptionListSchema,
    ReplicaSettingsDescription: ReplicaSettingsDescriptionSchema,
    ReplicaSettingsDescriptionList: ReplicaSettingsDescriptionListSchema,
    ReplicaStatus: ReplicaStatusSchema,
    String: StringSchema,
    TableClass: TableClassSchema,
    TableClassSummary: TableClassSummarySchema,
    TableName: TableNameSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTableSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetDynamodb20120810DescribeglobaltablesettingsModel.DescribeGlobalTableSettingsHeaders,
    body: 'DescribeGlobalTableSettingsInput',
    response: {
      200: 'DescribeGlobalTableSettingsOutput',
      480: 'GlobalTableNotFoundException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes Region-specific settings for a global table.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29 (Legacy)</a> of global tables. We recommend using <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> when creating new global tables, as it provides greater flexibility, higher efficiency and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you are using, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.DetermineVersion.html">Determining the version</a>. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_upgrade.html"> Updating global tables</a>. </p> </important>',
      operationId: 'DescribeGlobalTableSettings',
    },
  })
