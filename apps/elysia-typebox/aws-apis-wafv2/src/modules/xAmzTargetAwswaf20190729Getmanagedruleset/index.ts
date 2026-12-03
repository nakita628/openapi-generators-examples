import { Elysia } from 'elysia'
import {
  CapacityUnitSchema,
  EntityDescriptionSchema,
  EntityIdSchema,
  EntityNameSchema,
  GetManagedRuleSetRequestSchema,
  GetManagedRuleSetResponseSchema,
  LabelNameSchema,
  LockTokenSchema,
  ManagedRuleSetSchema,
  ManagedRuleSetVersionSchema,
  PublishedVersionsSchema,
  ResourceArnSchema,
  ScopeSchema,
  TimeWindowDaySchema,
  TimestampSchema,
  VersionKeyStringSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729GetmanagedrulesetModel } from './model'

export const xAmzTargetAwswaf20190729Getmanagedruleset = new Elysia()
  .model({
    CapacityUnit: CapacityUnitSchema,
    EntityDescription: EntityDescriptionSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    GetManagedRuleSetRequest: GetManagedRuleSetRequestSchema,
    GetManagedRuleSetResponse: GetManagedRuleSetResponseSchema,
    LabelName: LabelNameSchema,
    LockToken: LockTokenSchema,
    ManagedRuleSet: ManagedRuleSetSchema,
    ManagedRuleSetVersion: ManagedRuleSetVersionSchema,
    PublishedVersions: PublishedVersionsSchema,
    ResourceArn: ResourceArnSchema,
    Scope: ScopeSchema,
    TimeWindowDay: TimeWindowDaySchema,
    Timestamp: TimestampSchema,
    VersionKeyString: VersionKeyStringSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729GetmanagedrulesetModel.GetManagedRuleSetHeaders,
    body: 'GetManagedRuleSetRequest',
    response: {
      200: 'GetManagedRuleSetResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFNonexistentItemException',
      483: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the specified managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
      operationId: 'GetManagedRuleSet',
    },
  })
