import { Elysia } from 'elysia'
import {
  AffectedEntitySchema,
  DescribeAffectedEntitiesForOrganizationFailedSetSchema,
  DescribeAffectedEntitiesForOrganizationRequestSchema,
  DescribeAffectedEntitiesForOrganizationResponseSchema,
  EntityListSchema,
  EventAccountFilterSchema,
  InvalidPaginationTokenSchema,
  OrganizationAffectedEntitiesErrorItemSchema,
  OrganizationEntityFiltersListSchema,
  UnsupportedLocaleSchema,
  AccountIdSchema,
  EntityArnSchema,
  EntityStatusCodeSchema,
  EntityUrlSchema,
  EntityValueSchema,
  EventArnSchema,
  LocaleSchema,
  MaxResultsLowerRangeSchema,
  NextTokenSchema,
  StringSchema,
  TagSetSchema,
  TagValueSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwshealth20160804DescribeaffectedentitiesfororganizationModel } from './model'

export const xAmzTargetAwshealth20160804Describeaffectedentitiesfororganization = new Elysia()
  .model({
    AffectedEntity: AffectedEntitySchema,
    DescribeAffectedEntitiesForOrganizationFailedSet:
      DescribeAffectedEntitiesForOrganizationFailedSetSchema,
    DescribeAffectedEntitiesForOrganizationRequest:
      DescribeAffectedEntitiesForOrganizationRequestSchema,
    DescribeAffectedEntitiesForOrganizationResponse:
      DescribeAffectedEntitiesForOrganizationResponseSchema,
    EntityList: EntityListSchema,
    EventAccountFilter: EventAccountFilterSchema,
    InvalidPaginationToken: InvalidPaginationTokenSchema,
    OrganizationAffectedEntitiesErrorItem: OrganizationAffectedEntitiesErrorItemSchema,
    OrganizationEntityFiltersList: OrganizationEntityFiltersListSchema,
    UnsupportedLocale: UnsupportedLocaleSchema,
    AccountId: AccountIdSchema,
    EntityArn: EntityArnSchema,
    EntityStatusCode: EntityStatusCodeSchema,
    EntityUrl: EntityUrlSchema,
    EntityValue: EntityValueSchema,
    EventArn: EventArnSchema,
    Locale: LocaleSchema,
    MaxResultsLowerRange: MaxResultsLowerRangeSchema,
    NextToken: NextTokenSchema,
    String: StringSchema,
    TagSet: TagSetSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHealth_20160804.DescribeAffectedEntitiesForOrganization',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwshealth20160804DescribeaffectedentitiesfororganizationModel.DescribeAffectedEntitiesForOrganizationQuery,
      headers:
        XAmzTargetAwshealth20160804DescribeaffectedentitiesfororganizationModel.DescribeAffectedEntitiesForOrganizationHeaders,
      body: 'DescribeAffectedEntitiesForOrganizationRequest',
      response: {
        200: 'DescribeAffectedEntitiesForOrganizationResponse',
        480: 'InvalidPaginationToken',
        481: 'UnsupportedLocale',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of entities that have been affected by one or more events for one or more accounts in your organization in Organizations, based on the filter criteria. Entities can refer to individual customer resources, groups of customer resources, or any other construct, depending on the Amazon Web Services service.</p> <p>At least one event Amazon Resource Name (ARN) and account ID are required.</p> <p>Before you can call this operation, you must first enable Health to work with Organizations. To do this, call the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EnableHealthServiceAccessForOrganization.html">EnableHealthServiceAccessForOrganization</a> operation from your organization\'s management account.</p> <note> <ul> <li> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </li> <li> <p>This operation doesn\'t support resource-level permissions. You can\'t use this operation to allow or deny access to specific Health events. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/security_iam_id-based-policy-examples.html#resource-action-based-conditions">Resource- and action-based conditions</a> in the <i>Health User Guide</i>.</p> </li> </ul> </note>',
        operationId: 'DescribeAffectedEntitiesForOrganization',
      },
    },
  )
