import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IdParamsSchema = z.string()
export const RawParamsSchema = z.stringbool().default(false)
export const XApideckAppIdParamsSchema = z.string()
export const XApideckConsumerIdParamsSchema = z.string()
export const XApideckDownstreamAuthorizationParamsSchema = z.string()
export const XApideckDownstreamMethodParamsSchema = z.string()
export const XApideckDownstreamUrlParamsSchema = z.string()
export const XApideckServiceIdParamsSchema = z.string()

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
      schema: z
        .boolean()
        .meta({
          description: 'Indicates if the error returned in the body is from the downstream',
        }),
    },
  },
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z
          .string()
          .meta({
            description:
              'Contains parameter or domain specific information related to the error and why it occurred.',
            examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
          })
          .exactOptional(),
        error: z
          .string()
          .meta({
            description:
              'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
            examples: ['Unauthorized'],
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description: 'A human-readable message providing more details about the error.',
            examples: ['Unauthorized Request'],
          })
          .exactOptional(),
        ref: z
          .string()
          .meta({
            description: 'Link to documentation of error type',
            examples: ['https://developers.apideck.com/errors#unauthorizederror'],
          })
          .exactOptional(),
        status_code: z
          .number()
          .meta({ description: 'HTTP status code', examples: [401] })
          .exactOptional(),
        type_name: z
          .string()
          .meta({ description: 'The type of error returned', examples: ['UnauthorizedError'] })
          .exactOptional(),
      }),
    },
  },
  description: 'Unauthorized',
}

export const getProxyHandler = defineHandler({
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string(),
    'x-apideck-downstream-url': z.string(),
    'x-apideck-downstream-authorization': z.string().exactOptional(),
  }),
  response: z.any(),
})

export const putProxyHandler = defineHandler({
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string(),
    'x-apideck-downstream-url': z.string(),
    'x-apideck-downstream-authorization': z.string().exactOptional(),
  }),
  response: z.any(),
})

export const postProxyHandler = defineHandler({
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string(),
    'x-apideck-downstream-url': z.string(),
    'x-apideck-downstream-authorization': z.string().exactOptional(),
  }),
  response: z.any(),
})

export const deleteProxyHandler = defineHandler({
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string(),
    'x-apideck-downstream-url': z.string(),
    'x-apideck-downstream-authorization': z.string().exactOptional(),
  }),
  response: z.any(),
})

export const optionsProxyHandler = defineHandler({
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string(),
    'x-apideck-downstream-url': z.string(),
    'x-apideck-downstream-authorization': z.string().exactOptional(),
  }),
  response: z.any(),
})

export const patchProxyHandler = defineHandler({
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string(),
    'x-apideck-downstream-url': z.string(),
    'x-apideck-downstream-authorization': z.string().exactOptional(),
  }),
  response: z.any(),
})
