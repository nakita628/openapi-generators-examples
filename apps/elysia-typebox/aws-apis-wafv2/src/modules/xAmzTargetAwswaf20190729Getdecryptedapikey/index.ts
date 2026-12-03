import { Elysia } from 'elysia'
import {
  APIKeySchema,
  GetDecryptedAPIKeyRequestSchema,
  GetDecryptedAPIKeyResponseSchema,
  ScopeSchema,
  TimestampSchema,
  TokenDomainSchema,
  TokenDomainsSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFInvalidResourceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729GetdecryptedapikeyModel } from './model'

export const xAmzTargetAwswaf20190729Getdecryptedapikey = new Elysia()
  .model({
    APIKey: APIKeySchema,
    GetDecryptedAPIKeyRequest: GetDecryptedAPIKeyRequestSchema,
    GetDecryptedAPIKeyResponse: GetDecryptedAPIKeyResponseSchema,
    Scope: ScopeSchema,
    Timestamp: TimestampSchema,
    TokenDomain: TokenDomainSchema,
    TokenDomains: TokenDomainsSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFInvalidResourceException: WAFInvalidResourceExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729GetdecryptedapikeyModel.GetDecryptedAPIKeyHeaders,
    body: 'GetDecryptedAPIKeyRequest',
    response: {
      200: 'GetDecryptedAPIKeyResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFInvalidOperationException',
      483: 'WAFInvalidResourceException',
    },
    detail: {
      tags: [],
      description:
        'Returns your API key in decrypted form. Use this to check the token domains that you have defined for the key. ',
      operationId: 'GetDecryptedAPIKey',
    },
  })
