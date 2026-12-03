import { Elysia } from 'elysia'
import {
  EntityIdSchema,
  EntityNameSchema,
  LockTokenSchema,
  PutManagedRuleSetVersionsRequestSchema,
  PutManagedRuleSetVersionsResponseSchema,
  ResourceArnSchema,
  ScopeSchema,
  TimeWindowDaySchema,
  VersionKeyStringSchema,
  VersionToPublishSchema,
  VersionsToPublishSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729PutmanagedrulesetversionsModel } from './model'

export const xAmzTargetAwswaf20190729Putmanagedrulesetversions = new Elysia()
  .model({
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    LockToken: LockTokenSchema,
    PutManagedRuleSetVersionsRequest: PutManagedRuleSetVersionsRequestSchema,
    PutManagedRuleSetVersionsResponse: PutManagedRuleSetVersionsResponseSchema,
    ResourceArn: ResourceArnSchema,
    Scope: ScopeSchema,
    TimeWindowDay: TimeWindowDaySchema,
    VersionKeyString: VersionKeyStringSchema,
    VersionToPublish: VersionToPublishSchema,
    VersionsToPublish: VersionsToPublishSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFOptimisticLockException: WAFOptimisticLockExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwswaf20190729PutmanagedrulesetversionsModel.PutManagedRuleSetVersionsHeaders,
    body: 'PutManagedRuleSetVersionsRequest',
    response: {
      200: 'PutManagedRuleSetVersionsResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFNonexistentItemException',
      483: 'WAFOptimisticLockException',
      484: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Defines the versions of your managed rule set that you are offering to the customers. Customers see your offerings as managed rule groups with versioning.</p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note> <p>Customers retrieve their managed rule group list by calling <a>ListAvailableManagedRuleGroups</a>. The name that you provide here for your managed rule set is the name the customer sees for the corresponding managed rule group. Customers can retrieve the available versions for a managed rule group by calling <a>ListAvailableManagedRuleGroupVersions</a>. You provide a rule group specification for each version. For each managed rule set, you must specify a version that you recommend using. </p> <p>To initiate the expiration of a managed rule group version, use <a>UpdateManagedRuleSetVersionExpiryDate</a>.</p>',
      operationId: 'PutManagedRuleSetVersions',
    },
  })
