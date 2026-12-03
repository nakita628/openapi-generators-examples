import { Elysia } from 'elysia'
import {
  EntityDescriptionSchema,
  EntityIdSchema,
  EntityNameSchema,
  ListRuleGroupsRequestSchema,
  ListRuleGroupsResponseSchema,
  LockTokenSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ResourceArnSchema,
  RuleGroupSummariesSchema,
  RuleGroupSummarySchema,
  ScopeSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729ListrulegroupsModel } from './model'

export const xAmzTargetAwswaf20190729Listrulegroups = new Elysia()
  .model({
    EntityDescription: EntityDescriptionSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    ListRuleGroupsRequest: ListRuleGroupsRequestSchema,
    ListRuleGroupsResponse: ListRuleGroupsResponseSchema,
    LockToken: LockTokenSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceArn: ResourceArnSchema,
    RuleGroupSummaries: RuleGroupSummariesSchema,
    RuleGroupSummary: RuleGroupSummarySchema,
    Scope: ScopeSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.ListRuleGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729ListrulegroupsModel.ListRuleGroupsHeaders,
    body: 'ListRuleGroupsRequest',
    response: {
      200: 'ListRuleGroupsResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves an array of <a>RuleGroupSummary</a> objects for the rule groups that you manage. ',
      operationId: 'ListRuleGroups',
    },
  })
