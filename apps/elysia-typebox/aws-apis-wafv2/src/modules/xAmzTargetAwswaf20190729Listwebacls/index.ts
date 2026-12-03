import { Elysia } from 'elysia'
import {
  EntityDescriptionSchema,
  EntityIdSchema,
  EntityNameSchema,
  ListWebACLsRequestSchema,
  ListWebACLsResponseSchema,
  LockTokenSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ResourceArnSchema,
  ScopeSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WebACLSummariesSchema,
  WebACLSummarySchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729ListwebaclsModel } from './model'

export const xAmzTargetAwswaf20190729Listwebacls = new Elysia()
  .model({
    EntityDescription: EntityDescriptionSchema,
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    ListWebACLsRequest: ListWebACLsRequestSchema,
    ListWebACLsResponse: ListWebACLsResponseSchema,
    LockToken: LockTokenSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceArn: ResourceArnSchema,
    Scope: ScopeSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WebACLSummaries: WebACLSummariesSchema,
    WebACLSummary: WebACLSummarySchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.ListWebACLs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729ListwebaclsModel.ListWebACLsHeaders,
    body: 'ListWebACLsRequest',
    response: {
      200: 'ListWebACLsResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves an array of <a>WebACLSummary</a> objects for the web ACLs that you manage.',
      operationId: 'ListWebACLs',
    },
  })
