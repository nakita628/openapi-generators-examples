import { Elysia } from 'elysia'
import {
  APIKeySchema,
  APIKeyTokenDomainsSchema,
  CreateAPIKeyRequestSchema,
  CreateAPIKeyResponseSchema,
  ScopeSchema,
  TokenDomainSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFLimitsExceededExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729CreateapikeyModel } from './model'

export const xAmzTargetAwswaf20190729Createapikey = new Elysia()
  .model({
    APIKey: APIKeySchema,
    APIKeyTokenDomains: APIKeyTokenDomainsSchema,
    CreateAPIKeyRequest: CreateAPIKeyRequestSchema,
    CreateAPIKeyResponse: CreateAPIKeyResponseSchema,
    Scope: ScopeSchema,
    TokenDomain: TokenDomainSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFLimitsExceededException: WAFLimitsExceededExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.CreateAPIKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729CreateapikeyModel.CreateAPIKeyHeaders,
    body: 'CreateAPIKeyRequest',
    response: {
      200: 'CreateAPIKeyResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidParameterException',
      482: 'WAFInvalidOperationException',
      483: 'WAFLimitsExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an API key for use in the integration of the CAPTCHA API in your JavaScript client applications. The integration lets you customize the placement and characteristics of the CAPTCHA puzzle for your end users. For more information about the CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p> <p>The CAPTCHA API requires a key that authorizes CAPTCHA use from the client application domain. You can use a single key for up to 5 domains. After you generate a key, you can copy it for use in your JavaScript integration. </p>',
      operationId: 'CreateAPIKey',
    },
  })
