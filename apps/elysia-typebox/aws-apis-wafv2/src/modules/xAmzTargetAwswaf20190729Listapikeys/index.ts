import { Elysia } from 'elysia'
import {
  APIKeySchema,
  APIKeySummariesSchema,
  APIKeySummarySchema,
  APIKeyVersionSchema,
  ListAPIKeysRequestSchema,
  ListAPIKeysResponseSchema,
  NextMarkerSchema,
  OutputUrlSchema,
  PaginationLimitSchema,
  ScopeSchema,
  TimestampSchema,
  TokenDomainSchema,
  TokenDomainsSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFInvalidResourceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729ListapikeysModel } from './model'

export const xAmzTargetAwswaf20190729Listapikeys = new Elysia()
  .model({
    APIKey: APIKeySchema,
    APIKeySummaries: APIKeySummariesSchema,
    APIKeySummary: APIKeySummarySchema,
    APIKeyVersion: APIKeyVersionSchema,
    ListAPIKeysRequest: ListAPIKeysRequestSchema,
    ListAPIKeysResponse: ListAPIKeysResponseSchema,
    NextMarker: NextMarkerSchema,
    OutputUrl: OutputUrlSchema,
    PaginationLimit: PaginationLimitSchema,
    Scope: ScopeSchema,
    Timestamp: TimestampSchema,
    TokenDomain: TokenDomainSchema,
    TokenDomains: TokenDomainsSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFInvalidResourceException: WAFInvalidResourceExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.ListAPIKeys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729ListapikeysModel.ListAPIKeysHeaders,
    body: 'ListAPIKeysRequest',
    response: {
      200: 'ListAPIKeysResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFInvalidOperationException',
      483: 'WAFInvalidResourceException',
    },
    detail: {
      tags: [],
      description: "Retrieves a list of the API keys that you've defined for the specified scope. ",
      operationId: 'ListAPIKeys',
    },
  })
