import { Elysia } from 'elysia'
import {
  DateSchema,
  DescribeGlobalTableInputSchema,
  DescribeGlobalTableOutputSchema,
  GlobalTableArnStringSchema,
  GlobalTableDescriptionSchema,
  GlobalTableNotFoundExceptionSchema,
  GlobalTableStatusSchema,
  IndexNameSchema,
  InternalServerErrorSchema,
  KMSMasterKeyIdSchema,
  PositiveLongObjectSchema,
  ProvisionedThroughputOverrideSchema,
  RegionNameSchema,
  ReplicaDescriptionSchema,
  ReplicaDescriptionListSchema,
  ReplicaGlobalSecondaryIndexDescriptionSchema,
  ReplicaGlobalSecondaryIndexDescriptionListSchema,
  ReplicaStatusSchema,
  ReplicaStatusDescriptionSchema,
  ReplicaStatusPercentProgressSchema,
  TableClassSchema,
  TableClassSummarySchema,
  TableNameSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810DescribeglobaltableModel } from './model'

export const xAmzTargetDynamodb20120810Describeglobaltable = new Elysia()
  .model({
    Date: DateSchema,
    DescribeGlobalTableInput: DescribeGlobalTableInputSchema,
    DescribeGlobalTableOutput: DescribeGlobalTableOutputSchema,
    GlobalTableArnString: GlobalTableArnStringSchema,
    GlobalTableDescription: GlobalTableDescriptionSchema,
    GlobalTableNotFoundException: GlobalTableNotFoundExceptionSchema,
    GlobalTableStatus: GlobalTableStatusSchema,
    IndexName: IndexNameSchema,
    InternalServerError: InternalServerErrorSchema,
    KMSMasterKeyId: KMSMasterKeyIdSchema,
    PositiveLongObject: PositiveLongObjectSchema,
    ProvisionedThroughputOverride: ProvisionedThroughputOverrideSchema,
    RegionName: RegionNameSchema,
    ReplicaDescription: ReplicaDescriptionSchema,
    ReplicaDescriptionList: ReplicaDescriptionListSchema,
    ReplicaGlobalSecondaryIndexDescription: ReplicaGlobalSecondaryIndexDescriptionSchema,
    ReplicaGlobalSecondaryIndexDescriptionList: ReplicaGlobalSecondaryIndexDescriptionListSchema,
    ReplicaStatus: ReplicaStatusSchema,
    ReplicaStatusDescription: ReplicaStatusDescriptionSchema,
    ReplicaStatusPercentProgress: ReplicaStatusPercentProgressSchema,
    TableClass: TableClassSchema,
    TableClassSummary: TableClassSummarySchema,
    TableName: TableNameSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.DescribeGlobalTable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodb20120810DescribeglobaltableModel.DescribeGlobalTableHeaders,
    body: 'DescribeGlobalTableInput',
    response: {
      200: 'DescribeGlobalTableOutput',
      480: 'InternalServerError',
      481: 'GlobalTableNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the specified global table.</p> <important> <p>This operation only applies to <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V1.html">Version 2017.11.29 (Legacy)</a> of global tables. We recommend using <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.V2.html">Version 2019.11.21 (Current)</a> when creating new global tables, as it provides greater flexibility, higher efficiency and consumes less write capacity than 2017.11.29 (Legacy). To determine which version you are using, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/globaltables.DetermineVersion.html">Determining the version</a>. To update existing global tables from version 2017.11.29 (Legacy) to version 2019.11.21 (Current), see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_upgrade.html"> Updating global tables</a>. </p> </important>',
      operationId: 'DescribeGlobalTable',
    },
  })
