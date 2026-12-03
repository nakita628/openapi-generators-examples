import { Elysia } from 'elysia'
import {
  BooleanSchema,
  EntityDescriptionSchema,
  EntityNameSchema,
  ListAvailableManagedRuleGroupsRequestSchema,
  ListAvailableManagedRuleGroupsResponseSchema,
  ManagedRuleGroupSummariesSchema,
  ManagedRuleGroupSummarySchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ScopeSchema,
  VendorNameSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729ListavailablemanagedrulegroupsModel } from './model'

export const xAmzTargetAwswaf20190729Listavailablemanagedrulegroups = new Elysia()
  .model({
    Boolean: BooleanSchema,
    EntityDescription: EntityDescriptionSchema,
    EntityName: EntityNameSchema,
    ListAvailableManagedRuleGroupsRequest: ListAvailableManagedRuleGroupsRequestSchema,
    ListAvailableManagedRuleGroupsResponse: ListAvailableManagedRuleGroupsResponseSchema,
    ManagedRuleGroupSummaries: ManagedRuleGroupSummariesSchema,
    ManagedRuleGroupSummary: ManagedRuleGroupSummarySchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    Scope: ScopeSchema,
    VendorName: VendorNameSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswaf20190729ListavailablemanagedrulegroupsModel.ListAvailableManagedRuleGroupsHeaders,
      body: 'ListAvailableManagedRuleGroupsRequest',
      response: {
        200: 'ListAvailableManagedRuleGroupsResponse',
        480: 'WAFInternalErrorException',
        481: 'WAFInvalidParameterException',
        482: 'WAFInvalidOperationException',
      },
      detail: {
        tags: [],
        description:
          "Retrieves an array of managed rule groups that are available for you to use. This list includes all Amazon Web Services Managed Rules rule groups and all of the Amazon Web Services Marketplace managed rule groups that you're subscribed to.",
        operationId: 'ListAvailableManagedRuleGroups',
      },
    },
  )
