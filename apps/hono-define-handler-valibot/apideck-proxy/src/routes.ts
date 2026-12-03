import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IdParamsSchema = v.string()
export const RawParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const XApideckAppIdParamsSchema = v.string()
export const XApideckConsumerIdParamsSchema = v.string()
export const XApideckDownstreamAuthorizationParamsSchema = v.string()
export const XApideckDownstreamMethodParamsSchema = v.string()
export const XApideckDownstreamUrlParamsSchema = v.string()
export const XApideckServiceIdParamsSchema = v.string()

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
      schema: v.pipe(
        v.boolean(),
        v.description('Indicates if the error returned in the body is from the downstream'),
      ),
    },
  },
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.description(
              'Contains parameter or domain specific information related to the error and why it occurred.',
            ),
            v.metadata({
              examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
            }),
          ),
          error: v.pipe(
            v.string(),
            v.description(
              'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
            ),
            v.metadata({ examples: ['Unauthorized'] }),
          ),
          message: v.pipe(
            v.string(),
            v.description('A human-readable message providing more details about the error.'),
            v.metadata({ examples: ['Unauthorized Request'] }),
          ),
          ref: v.pipe(
            v.string(),
            v.description('Link to documentation of error type'),
            v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
          ),
          status_code: v.pipe(
            v.number(),
            v.description('HTTP status code'),
            v.metadata({ examples: [401] }),
          ),
          type_name: v.pipe(
            v.string(),
            v.description('The type of error returned'),
            v.metadata({ examples: ['UnauthorizedError'] }),
          ),
        }),
      ),
    },
  },
  description: 'Unauthorized',
}

export const getProxyHandler = defineHandler({
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.string(),
    'x-apideck-downstream-url': v.string(),
    'x-apideck-downstream-authorization': v.optional(v.string()),
  }),
  response: v.any(),
})

export const putProxyHandler = defineHandler({
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.string(),
    'x-apideck-downstream-url': v.string(),
    'x-apideck-downstream-authorization': v.optional(v.string()),
  }),
  response: v.any(),
})

export const postProxyHandler = defineHandler({
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.string(),
    'x-apideck-downstream-url': v.string(),
    'x-apideck-downstream-authorization': v.optional(v.string()),
  }),
  response: v.any(),
})

export const deleteProxyHandler = defineHandler({
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.string(),
    'x-apideck-downstream-url': v.string(),
    'x-apideck-downstream-authorization': v.optional(v.string()),
  }),
  response: v.any(),
})

export const optionsProxyHandler = defineHandler({
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.string(),
    'x-apideck-downstream-url': v.string(),
    'x-apideck-downstream-authorization': v.optional(v.string()),
  }),
  response: v.any(),
})

export const patchProxyHandler = defineHandler({
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.string(),
    'x-apideck-downstream-url': v.string(),
    'x-apideck-downstream-authorization': v.optional(v.string()),
  }),
  response: v.any(),
})
