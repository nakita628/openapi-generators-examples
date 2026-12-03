import { resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RawParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const XApideckAppIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XApideckConsumerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XApideckDownstreamAuthorizationParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const XApideckDownstreamMethodParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XApideckDownstreamUrlParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XApideckServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
        toStandardSchemaV1(
          Type.Boolean({
            description: 'Indicates if the error returned in the body is from the downstream',
          }),
        ),
      ),
    },
  },
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            detail: Type.Optional(
              Type.String({
                description:
                  'Contains parameter or domain specific information related to the error and why it occurred.',
                examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
              }),
            ),
            error: Type.Optional(
              Type.String({
                description:
                  'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
                examples: ['Unauthorized'],
              }),
            ),
            message: Type.Optional(
              Type.String({
                description: 'A human-readable message providing more details about the error.',
                examples: ['Unauthorized Request'],
              }),
            ),
            ref: Type.Optional(
              Type.String({
                description: 'Link to documentation of error type',
                examples: ['https://developers.apideck.com/errors#unauthorizederror'],
              }),
            ),
            status_code: Type.Optional(
              Type.Number({ description: 'HTTP status code', examples: [401] }),
            ),
            type_name: Type.Optional(
              Type.String({
                description: 'The type of error returned',
                examples: ['UnauthorizedError'],
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Unauthorized',
}
