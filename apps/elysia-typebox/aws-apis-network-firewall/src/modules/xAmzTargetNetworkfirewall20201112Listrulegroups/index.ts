import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  ListRuleGroupsRequestSchema,
  ListRuleGroupsResponseSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ResourceArnSchema,
  ResourceManagedStatusSchema,
  ResourceManagedTypeSchema,
  ResourceNameSchema,
  RuleGroupMetadataSchema,
  RuleGroupTypeSchema,
  RuleGroupsSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112ListrulegroupsModel } from './model'

export const xAmzTargetNetworkfirewall20201112Listrulegroups = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListRuleGroupsRequest: ListRuleGroupsRequestSchema,
    ListRuleGroupsResponse: ListRuleGroupsResponseSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceArn: ResourceArnSchema,
    ResourceManagedStatus: ResourceManagedStatusSchema,
    ResourceManagedType: ResourceManagedTypeSchema,
    ResourceName: ResourceNameSchema,
    RuleGroupMetadata: RuleGroupMetadataSchema,
    RuleGroupType: RuleGroupTypeSchema,
    RuleGroups: RuleGroupsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetNetworkfirewall20201112ListrulegroupsModel.ListRuleGroupsQuery,
      headers: XAmzTargetNetworkfirewall20201112ListrulegroupsModel.ListRuleGroupsHeaders,
      body: 'ListRuleGroupsRequest',
      response: {
        200: 'ListRuleGroupsResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Retrieves the metadata for the rule groups that you have defined. Depending on your setting for max results and the number of rule groups, a single call might not return the full list. ',
        operationId: 'ListRuleGroups',
      },
    },
  )
