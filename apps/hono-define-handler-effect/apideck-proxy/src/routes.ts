import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const IdParamsSchema = Schema.String
export const RawParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const XApideckAppIdParamsSchema = Schema.String
export const XApideckConsumerIdParamsSchema = Schema.String
export const XApideckDownstreamAuthorizationParamsSchema = Schema.String
export const XApideckDownstreamMethodParamsSchema = Schema.String
export const XApideckDownstreamUrlParamsSchema = Schema.String
export const XApideckServiceIdParamsSchema = Schema.String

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
      schema: Schema.Boolean.annotate({
        description: 'Indicates if the error returned in the body is from the downstream',
      }),
    },
  },
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        detail: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Contains parameter or domain specific information related to the error and why it occurred.',
            jsonSchemaExamples: [
              'Failed to generate valid JWT Session. Verify applicationId is correct',
            ],
          }),
        ),
        error: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
            jsonSchemaExamples: ['Unauthorized'],
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A human-readable message providing more details about the error.',
            jsonSchemaExamples: ['Unauthorized Request'],
          }),
        ),
        ref: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Link to documentation of error type',
            jsonSchemaExamples: ['https://developers.apideck.com/errors#unauthorizederror'],
          }),
        ),
        status_code: Schema.optionalKey(
          Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [401] }),
        ),
        type_name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The type of error returned',
            jsonSchemaExamples: ['UnauthorizedError'],
          }),
        ),
      }),
    },
  },
  description: 'Unauthorized',
}

export const getProxyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.String,
      'x-apideck-downstream-url': Schema.String,
      'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putProxyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.String,
      'x-apideck-downstream-url': Schema.String,
      'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postProxyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.String,
      'x-apideck-downstream-url': Schema.String,
      'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const deleteProxyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.String,
      'x-apideck-downstream-url': Schema.String,
      'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const optionsProxyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.String,
      'x-apideck-downstream-url': Schema.String,
      'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const patchProxyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.String,
      'x-apideck-downstream-url': Schema.String,
      'x-apideck-downstream-authorization': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})
