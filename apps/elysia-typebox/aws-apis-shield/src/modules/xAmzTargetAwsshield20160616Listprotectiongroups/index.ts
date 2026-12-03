import { Elysia } from 'elysia'
import {
  InclusionProtectionGroupFiltersSchema,
  InternalErrorExceptionSchema,
  InvalidPaginationTokenExceptionSchema,
  ListProtectionGroupsRequestSchema,
  ListProtectionGroupsResponseSchema,
  MaxResultsSchema,
  ProtectedResourceTypeSchema,
  ProtectedResourceTypeFiltersSchema,
  ProtectionGroupSchema,
  ProtectionGroupAggregationSchema,
  ProtectionGroupAggregationFiltersSchema,
  ProtectionGroupIdSchema,
  ProtectionGroupIdFiltersSchema,
  ProtectionGroupMembersSchema,
  ProtectionGroupPatternSchema,
  ProtectionGroupPatternFiltersSchema,
  ProtectionGroupsSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616ListprotectiongroupsModel } from './model'

export const xAmzTargetAwsshield20160616Listprotectiongroups = new Elysia()
  .model({
    InclusionProtectionGroupFilters: InclusionProtectionGroupFiltersSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
    ListProtectionGroupsRequest: ListProtectionGroupsRequestSchema,
    ListProtectionGroupsResponse: ListProtectionGroupsResponseSchema,
    MaxResults: MaxResultsSchema,
    ProtectedResourceType: ProtectedResourceTypeSchema,
    ProtectedResourceTypeFilters: ProtectedResourceTypeFiltersSchema,
    ProtectionGroup: ProtectionGroupSchema,
    ProtectionGroupAggregation: ProtectionGroupAggregationSchema,
    ProtectionGroupAggregationFilters: ProtectionGroupAggregationFiltersSchema,
    ProtectionGroupId: ProtectionGroupIdSchema,
    ProtectionGroupIdFilters: ProtectionGroupIdFiltersSchema,
    ProtectionGroupMembers: ProtectionGroupMembersSchema,
    ProtectionGroupPattern: ProtectionGroupPatternSchema,
    ProtectionGroupPatternFilters: ProtectionGroupPatternFiltersSchema,
    ProtectionGroups: ProtectionGroupsSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Token: TokenSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShield_20160616.ListProtectionGroups',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsshield20160616ListprotectiongroupsModel.ListProtectionGroupsQuery,
      headers: XAmzTargetAwsshield20160616ListprotectiongroupsModel.ListProtectionGroupsHeaders,
      body: 'ListProtectionGroupsRequest',
      response: {
        200: 'ListProtectionGroupsResponse',
        480: 'InternalErrorException',
        481: 'ResourceNotFoundException',
        482: 'InvalidPaginationTokenException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves <a>ProtectionGroup</a> objects for the account. You can retrieve all protection groups or you can provide filtering criteria and retrieve just the subset of protection groups that match the criteria. ',
        operationId: 'ListProtectionGroups',
      },
    },
  )
