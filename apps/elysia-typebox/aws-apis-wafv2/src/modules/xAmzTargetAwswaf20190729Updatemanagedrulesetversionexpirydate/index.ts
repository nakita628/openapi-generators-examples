import { Elysia } from 'elysia'
import {
  EntityIdSchema,
  EntityNameSchema,
  LockTokenSchema,
  ScopeSchema,
  TimestampSchema,
  UpdateManagedRuleSetVersionExpiryDateRequestSchema,
  UpdateManagedRuleSetVersionExpiryDateResponseSchema,
  VersionKeyStringSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729UpdatemanagedrulesetversionexpirydateModel } from './model'

export const xAmzTargetAwswaf20190729Updatemanagedrulesetversionexpirydate = new Elysia()
  .model({
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    LockToken: LockTokenSchema,
    Scope: ScopeSchema,
    Timestamp: TimestampSchema,
    UpdateManagedRuleSetVersionExpiryDateRequest:
      UpdateManagedRuleSetVersionExpiryDateRequestSchema,
    UpdateManagedRuleSetVersionExpiryDateResponse:
      UpdateManagedRuleSetVersionExpiryDateResponseSchema,
    VersionKeyString: VersionKeyStringSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFOptimisticLockException: WAFOptimisticLockExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswaf20190729UpdatemanagedrulesetversionexpirydateModel.UpdateManagedRuleSetVersionExpiryDateHeaders,
      body: 'UpdateManagedRuleSetVersionExpiryDateRequest',
      response: {
        200: 'UpdateManagedRuleSetVersionExpiryDateResponse',
        480: 'WAFInternalErrorException',
        481: 'WAFInvalidParameterException',
        482: 'WAFNonexistentItemException',
        483: 'WAFOptimisticLockException',
        484: 'WAFInvalidOperationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the expiration information for your managed rule set. Use this to initiate the expiration of a managed rule group version. After you initiate expiration for a version, WAF excludes it from the response to <a>ListAvailableManagedRuleGroupVersions</a> for the managed rule group. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
        operationId: 'UpdateManagedRuleSetVersionExpiryDate',
      },
    },
  )
