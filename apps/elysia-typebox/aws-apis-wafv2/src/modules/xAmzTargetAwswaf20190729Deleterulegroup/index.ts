import { Elysia } from 'elysia'
import {
  DeleteRuleGroupRequestSchema,
  DeleteRuleGroupResponseSchema,
  EntityIdSchema,
  EntityNameSchema,
  LockTokenSchema,
  ScopeSchema,
  WAFAssociatedItemExceptionSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729DeleterulegroupModel } from './model'

export const xAmzTargetAwswaf20190729Deleterulegroup = new Elysia()
  .model({
    DeleteRuleGroupRequest: DeleteRuleGroupRequestSchema,
    DeleteRuleGroupResponse: DeleteRuleGroupResponseSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    LockToken: LockTokenSchema,
    Scope: ScopeSchema,
    WAFAssociatedItemException: WAFAssociatedItemExceptionSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFOptimisticLockException: WAFOptimisticLockExceptionSchema,
    WAFTagOperationException: WAFTagOperationExceptionSchema,
    WAFTagOperationInternalErrorException: WAFTagOperationInternalErrorExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729DeleterulegroupModel.DeleteRuleGroupHeaders,
    body: 'DeleteRuleGroupRequest',
    response: {
      200: 'DeleteRuleGroupResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFNonexistentItemException',
      483: 'WAFOptimisticLockException',
      484: 'WAFAssociatedItemException',
      485: 'WAFTagOperationException',
      486: 'WAFTagOperationInternalErrorException',
      487: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified <a>RuleGroup</a>.',
      operationId: 'DeleteRuleGroup',
    },
  })
