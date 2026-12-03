import { Elysia } from 'elysia'
import {
  DeleteRegexPatternSetRequestSchema,
  DeleteRegexPatternSetResponseSchema,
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
import { XAmzTargetAwswaf20190729DeleteregexpatternsetModel } from './model'

export const xAmzTargetAwswaf20190729Deleteregexpatternset = new Elysia()
  .model({
    DeleteRegexPatternSetRequest: DeleteRegexPatternSetRequestSchema,
    DeleteRegexPatternSetResponse: DeleteRegexPatternSetResponseSchema,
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
  .post('/#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729DeleteregexpatternsetModel.DeleteRegexPatternSetHeaders,
    body: 'DeleteRegexPatternSetRequest',
    response: {
      200: 'DeleteRegexPatternSetResponse',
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
      description: 'Deletes the specified <a>RegexPatternSet</a>.',
      operationId: 'DeleteRegexPatternSet',
    },
  })
