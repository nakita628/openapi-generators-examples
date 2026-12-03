import { Elysia } from 'elysia'
import {
  EntityDescriptionSchema,
  EntityIdSchema,
  EntityNameSchema,
  IPSetSummariesSchema,
  IPSetSummarySchema,
  ListIPSetsRequestSchema,
  ListIPSetsResponseSchema,
  LockTokenSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ResourceArnSchema,
  ScopeSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729ListipsetsModel } from './model'

export const xAmzTargetAwswaf20190729Listipsets = new Elysia()
  .model({
    EntityDescription: EntityDescriptionSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    IPSetSummaries: IPSetSummariesSchema,
    IPSetSummary: IPSetSummarySchema,
    ListIPSetsRequest: ListIPSetsRequestSchema,
    ListIPSetsResponse: ListIPSetsResponseSchema,
    LockToken: LockTokenSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceArn: ResourceArnSchema,
    Scope: ScopeSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.ListIPSets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729ListipsetsModel.ListIPSetsHeaders,
    body: 'ListIPSetsRequest',
    response: {
      200: 'ListIPSetsResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves an array of <a>IPSetSummary</a> objects for the IP sets that you manage.',
      operationId: 'ListIPSets',
    },
  })
