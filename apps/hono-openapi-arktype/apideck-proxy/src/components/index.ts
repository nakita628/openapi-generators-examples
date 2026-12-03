import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const IdParamsSchema = resolver(type('string'))
export const RawParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const XApideckAppIdParamsSchema = resolver(type('string'))
export const XApideckConsumerIdParamsSchema = resolver(type('string'))
export const XApideckDownstreamAuthorizationParamsSchema = resolver(type('string'))
export const XApideckDownstreamMethodParamsSchema = resolver(type('string'))
export const XApideckDownstreamUrlParamsSchema = resolver(type('string'))
export const XApideckServiceIdParamsSchema = resolver(type('string'))

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const ApplicationIdSecurityScheme = {
  description: 'The ID of your Unify application',
  in: 'header',
  name: 'x-apideck-app-id',
  type: 'apiKey',
}

export const OkResponse = {
  content: { 'application/json': { example: {}, schema: {} } },
  description: 'Ok',
}
export const ProxyErrorResponse = {
  content: { 'application/json': { schema: {} } },
  description: 'Proxy error',
  headers: {
    'x-apideck-downstream-error': {
      schema: resolver(
        type('boolean').describe(
          'Indicates if the error returned in the body is from the downstream',
        ),
      ),
    },
  },
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'detail?': type('string').describe(
            'Contains parameter or domain specific information related to the error and why it occurred.',
          ),
          'error?': type('string').describe(
            'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
          ),
          'message?': type('string').describe(
            'A human-readable message providing more details about the error.',
          ),
          'ref?': type('string').describe('Link to documentation of error type'),
          'status_code?': type('number').describe('HTTP status code'),
          'type_name?': type('string').describe('The type of error returned'),
        }),
      ),
    },
  },
  description: 'Unauthorized',
}
