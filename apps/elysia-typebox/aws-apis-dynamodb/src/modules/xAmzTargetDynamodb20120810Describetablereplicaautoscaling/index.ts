import { Elysia } from 'elysia'
import {
  AutoScalingPolicyDescriptionSchema,
  AutoScalingPolicyDescriptionListSchema,
  AutoScalingPolicyNameSchema,
  AutoScalingSettingsDescriptionSchema,
  AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema,
  BooleanObjectSchema,
  DescribeTableReplicaAutoScalingInputSchema,
  DescribeTableReplicaAutoScalingOutputSchema,
  DoubleObjectSchema,
  IndexNameSchema,
  IndexStatusSchema,
  IntegerObjectSchema,
  InternalServerErrorSchema,
  PositiveLongObjectSchema,
  RegionNameSchema,
  ReplicaAutoScalingDescriptionSchema,
  ReplicaAutoScalingDescriptionListSchema,
  ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema,
  ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema,
  ReplicaStatusSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TableAutoScalingDescriptionSchema,
  TableNameSchema,
  TableStatusSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810DescribetablereplicaautoscalingModel } from './model'

export const xAmzTargetDynamodb20120810Describetablereplicaautoscaling = new Elysia()
  .model({
    AutoScalingPolicyDescription: AutoScalingPolicyDescriptionSchema,
    AutoScalingPolicyDescriptionList: AutoScalingPolicyDescriptionListSchema,
    AutoScalingPolicyName: AutoScalingPolicyNameSchema,
    AutoScalingSettingsDescription: AutoScalingSettingsDescriptionSchema,
    AutoScalingTargetTrackingScalingPolicyConfigurationDescription:
      AutoScalingTargetTrackingScalingPolicyConfigurationDescriptionSchema,
    BooleanObject: BooleanObjectSchema,
    DescribeTableReplicaAutoScalingInput: DescribeTableReplicaAutoScalingInputSchema,
    DescribeTableReplicaAutoScalingOutput: DescribeTableReplicaAutoScalingOutputSchema,
    DoubleObject: DoubleObjectSchema,
    IndexName: IndexNameSchema,
    IndexStatus: IndexStatusSchema,
    IntegerObject: IntegerObjectSchema,
    InternalServerError: InternalServerErrorSchema,
    PositiveLongObject: PositiveLongObjectSchema,
    RegionName: RegionNameSchema,
    ReplicaAutoScalingDescription: ReplicaAutoScalingDescriptionSchema,
    ReplicaAutoScalingDescriptionList: ReplicaAutoScalingDescriptionListSchema,
    ReplicaGlobalSecondaryIndexAutoScalingDescription:
      ReplicaGlobalSecondaryIndexAutoScalingDescriptionSchema,
    ReplicaGlobalSecondaryIndexAutoScalingDescriptionList:
      ReplicaGlobalSecondaryIndexAutoScalingDescriptionListSchema,
    ReplicaStatus: ReplicaStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    TableAutoScalingDescription: TableAutoScalingDescriptionSchema,
    TableName: TableNameSchema,
    TableStatus: TableStatusSchema,
  })
  .post(
    '/#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDynamodb20120810DescribetablereplicaautoscalingModel.DescribeTableReplicaAutoScalingHeaders,
      body: 'DescribeTableReplicaAutoScalingInput',
      response: {
        200: 'DescribeTableReplicaAutoScalingOutput',
        480: 'ResourceNotFoundException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Describes auto scaling settings across replicas of the global table at once.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> of global tables.</p> </important>',
        operationId: 'DescribeTableReplicaAutoScaling',
      },
    },
  )
