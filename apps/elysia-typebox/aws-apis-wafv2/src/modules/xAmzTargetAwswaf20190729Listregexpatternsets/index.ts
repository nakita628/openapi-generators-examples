import { Elysia } from 'elysia'
import {
  EntityDescriptionSchema,
  EntityIdSchema,
  EntityNameSchema,
  ListRegexPatternSetsRequestSchema,
  ListRegexPatternSetsResponseSchema,
  LockTokenSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  RegexPatternSetSummariesSchema,
  RegexPatternSetSummarySchema,
  ResourceArnSchema,
  ScopeSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729ListregexpatternsetsModel } from './model'

export const xAmzTargetAwswaf20190729Listregexpatternsets = new Elysia()
  .model({
    EntityDescription: EntityDescriptionSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    ListRegexPatternSetsRequest: ListRegexPatternSetsRequestSchema,
    ListRegexPatternSetsResponse: ListRegexPatternSetsResponseSchema,
    LockToken: LockTokenSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    RegexPatternSetSummaries: RegexPatternSetSummariesSchema,
    RegexPatternSetSummary: RegexPatternSetSummarySchema,
    ResourceArn: ResourceArnSchema,
    Scope: ScopeSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729ListregexpatternsetsModel.ListRegexPatternSetsHeaders,
    body: 'ListRegexPatternSetsRequest',
    response: {
      200: 'ListRegexPatternSetsResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves an array of <a>RegexPatternSetSummary</a> objects for the regex pattern sets that you manage.',
      operationId: 'ListRegexPatternSets',
    },
  })
