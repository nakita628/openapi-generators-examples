import { Elysia } from 'elysia'
import {
  EntityDescriptionSchema,
  EntityIdSchema,
  EntityNameSchema,
  LabelNameSchema,
  ListManagedRuleSetsRequestSchema,
  ListManagedRuleSetsResponseSchema,
  LockTokenSchema,
  ManagedRuleSetSummariesSchema,
  ManagedRuleSetSummarySchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ResourceArnSchema,
  ScopeSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729ListmanagedrulesetsModel } from './model'

export const xAmzTargetAwswaf20190729Listmanagedrulesets = new Elysia()
  .model({
    EntityDescription: EntityDescriptionSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    LabelName: LabelNameSchema,
    ListManagedRuleSetsRequest: ListManagedRuleSetsRequestSchema,
    ListManagedRuleSetsResponse: ListManagedRuleSetsResponseSchema,
    LockToken: LockTokenSchema,
    ManagedRuleSetSummaries: ManagedRuleSetSummariesSchema,
    ManagedRuleSetSummary: ManagedRuleSetSummarySchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceArn: ResourceArnSchema,
    Scope: ScopeSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729ListmanagedrulesetsModel.ListManagedRuleSetsHeaders,
    body: 'ListManagedRuleSetsRequest',
    response: {
      200: 'ListManagedRuleSetsResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the managed rule sets that you own. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
      operationId: 'ListManagedRuleSets',
    },
  })
