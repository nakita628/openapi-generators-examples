import { Elysia } from 'elysia'
import {
  EntityDescriptionSchema,
  EntityIdSchema,
  EntityNameSchema,
  GetRegexPatternSetRequestSchema,
  GetRegexPatternSetResponseSchema,
  LockTokenSchema,
  RegexSchema,
  RegexPatternSetSchema,
  RegexPatternStringSchema,
  RegularExpressionListSchema,
  ResourceArnSchema,
  ScopeSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729GetregexpatternsetModel } from './model'

export const xAmzTargetAwswaf20190729Getregexpatternset = new Elysia()
  .model({
    EntityDescription: EntityDescriptionSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    GetRegexPatternSetRequest: GetRegexPatternSetRequestSchema,
    GetRegexPatternSetResponse: GetRegexPatternSetResponseSchema,
    LockToken: LockTokenSchema,
    Regex: RegexSchema,
    RegexPatternSet: RegexPatternSetSchema,
    RegexPatternString: RegexPatternStringSchema,
    RegularExpressionList: RegularExpressionListSchema,
    ResourceArn: ResourceArnSchema,
    Scope: ScopeSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729GetregexpatternsetModel.GetRegexPatternSetHeaders,
    body: 'GetRegexPatternSetRequest',
    response: {
      200: 'GetRegexPatternSetResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFNonexistentItemException',
      483: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the specified <a>RegexPatternSet</a>.',
      operationId: 'GetRegexPatternSet',
    },
  })
