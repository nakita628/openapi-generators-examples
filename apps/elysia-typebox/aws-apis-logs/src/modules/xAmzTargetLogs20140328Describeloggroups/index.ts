import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AccountIdsSchema,
  ArnSchema,
  DataProtectionStatusSchema,
  DaysSchema,
  DescribeLimitSchema,
  DescribeLogGroupsRequestSchema,
  DescribeLogGroupsResponseSchema,
  FilterCountSchema,
  IncludeLinkedAccountsSchema,
  InheritedPropertiesSchema,
  InheritedPropertySchema,
  InvalidParameterExceptionSchema,
  KmsKeyIdSchema,
  LogGroupSchema,
  LogGroupNameSchema,
  LogGroupNamePatternSchema,
  LogGroupsSchema,
  NextTokenSchema,
  ServiceUnavailableExceptionSchema,
  StoredBytesSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DescribeloggroupsModel } from './model'

export const xAmzTargetLogs20140328Describeloggroups = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AccountIds: AccountIdsSchema,
    Arn: ArnSchema,
    DataProtectionStatus: DataProtectionStatusSchema,
    Days: DaysSchema,
    DescribeLimit: DescribeLimitSchema,
    DescribeLogGroupsRequest: DescribeLogGroupsRequestSchema,
    DescribeLogGroupsResponse: DescribeLogGroupsResponseSchema,
    FilterCount: FilterCountSchema,
    IncludeLinkedAccounts: IncludeLinkedAccountsSchema,
    InheritedProperties: InheritedPropertiesSchema,
    InheritedProperty: InheritedPropertySchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KmsKeyId: KmsKeyIdSchema,
    LogGroup: LogGroupSchema,
    LogGroupName: LogGroupNameSchema,
    LogGroupNamePattern: LogGroupNamePatternSchema,
    LogGroups: LogGroupsSchema,
    NextToken: NextTokenSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StoredBytes: StoredBytesSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DescribeLogGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetLogs20140328DescribeloggroupsModel.DescribeLogGroupsQuery,
    headers: XAmzTargetLogs20140328DescribeloggroupsModel.DescribeLogGroupsHeaders,
    body: 'DescribeLogGroupsRequest',
    response: {
      200: 'DescribeLogGroupsResponse',
      480: 'InvalidParameterException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the specified log groups. You can list all your log groups or filter the results by prefix. The results are ASCII-sorted by log group name.</p> <p>CloudWatch Logs doesn’t support IAM policies that control access to the <code>DescribeLogGroups</code> action by using the <code>aws:ResourceTag/<i>key-name</i> </code> condition key. Other CloudWatch Logs actions do support the use of the <code>aws:ResourceTag/<i>key-name</i> </code> condition key to control access. For more information about using tags to control access, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
      operationId: 'DescribeLogGroups',
    },
  })
