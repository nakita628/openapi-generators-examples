import { Elysia } from 'elysia'
import {
  AmazonResourceTypeSchema,
  ConstraintViolationExceptionSchema,
  GetComplianceSummaryInputSchema,
  GetComplianceSummaryOutputSchema,
  GroupBySchema,
  GroupByAttributeSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedSchema,
  MaxResultsGetComplianceSummarySchema,
  NonCompliantResourcesSchema,
  PaginationTokenSchema,
  RegionSchema,
  RegionFilterListSchema,
  ResourceTypeFilterListSchema,
  SummarySchema,
  SummaryListSchema,
  TagKeySchema,
  TagKeyFilterListSchema,
  TargetIdSchema,
  TargetIdFilterListSchema,
  TargetIdTypeSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetResourcegroupstaggingapi20170126GetcompliancesummaryModel } from './model'

export const xAmzTargetResourcegroupstaggingapi20170126Getcompliancesummary = new Elysia()
  .model({
    AmazonResourceType: AmazonResourceTypeSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    GetComplianceSummaryInput: GetComplianceSummaryInputSchema,
    GetComplianceSummaryOutput: GetComplianceSummaryOutputSchema,
    GroupBy: GroupBySchema,
    GroupByAttribute: GroupByAttributeSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdated: LastUpdatedSchema,
    MaxResultsGetComplianceSummary: MaxResultsGetComplianceSummarySchema,
    NonCompliantResources: NonCompliantResourcesSchema,
    PaginationToken: PaginationTokenSchema,
    Region: RegionSchema,
    RegionFilterList: RegionFilterListSchema,
    ResourceTypeFilterList: ResourceTypeFilterListSchema,
    Summary: SummarySchema,
    SummaryList: SummaryListSchema,
    TagKey: TagKeySchema,
    TagKeyFilterList: TagKeyFilterListSchema,
    TargetId: TargetIdSchema,
    TargetIdFilterList: TargetIdFilterListSchema,
    TargetIdType: TargetIdTypeSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetResourcegroupstaggingapi20170126GetcompliancesummaryModel.GetComplianceSummaryQuery,
      headers:
        XAmzTargetResourcegroupstaggingapi20170126GetcompliancesummaryModel.GetComplianceSummaryHeaders,
      body: 'GetComplianceSummaryInput',
      response: {
        200: 'GetComplianceSummaryOutput',
        480: 'ConstraintViolationException',
        481: 'InternalServiceException',
        482: 'InvalidParameterException',
        483: 'ThrottledException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a table that shows counts of resources that are noncompliant with their tag policies.</p> <p>For more information on tag policies, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">Tag Policies</a> in the <i>Organizations User Guide.</i> </p> <p>You can call this operation only from the organization\'s management account and from the us-east-1 Region.</p> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
        operationId: 'GetComplianceSummary',
      },
    },
  )
