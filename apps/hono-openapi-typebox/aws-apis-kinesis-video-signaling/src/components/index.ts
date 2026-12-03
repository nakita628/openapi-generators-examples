import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const UriSchema = Type.String({ ref: 'Uri', minLength: 1, maxLength: 256 })

export type Uri = Static<typeof UriSchema>

export const UrisSchema = Type.Array(UriSchema, { ref: 'Uris' })

export type Uris = Static<typeof UrisSchema>

export const UsernameSchema = Type.String({
  ref: 'Username',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type Username = Static<typeof UsernameSchema>

export const PasswordSchema = Type.String({
  ref: 'Password',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type Password = Static<typeof PasswordSchema>

export const TtlSchema = Type.Integer({ ref: 'Ttl', minimum: 30, maximum: 86400 })

export type Ttl = Static<typeof TtlSchema>

export const IceServerSchema = Type.Object(
  {
    Uris: Type.Optional(
      Type.Intersect([
        UrisSchema,
        Type.Any({
          description:
            'An array of URIs, in the form specified in the <a href="https://tools.ietf.org/html/draft-petithuguenin-behave-turn-uris-03">I-D.petithuguenin-behave-turn-uris</a> spec. These URIs provide the different addresses and/or protocols that can be used to reach the TURN server.',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        UsernameSchema,
        Type.Any({ description: 'A username to login to the ICE server.' }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        PasswordSchema,
        Type.Any({ description: 'A password to login to the ICE server.' }),
      ]),
    ),
    Ttl: Type.Optional(
      Type.Intersect([
        TtlSchema,
        Type.Any({
          description:
            'The period of time, in seconds, during which the username and password are valid.',
        }),
      ]),
    ),
  },
  { ref: 'IceServer', description: 'A structure for the ICE server connection data.' },
)

export type IceServer = Static<typeof IceServerSchema>

export const IceServerListSchema = Type.Array(IceServerSchema, { ref: 'IceServerList' })

export type IceServerList = Static<typeof IceServerListSchema>

export const GetIceServerConfigResponseSchema = Type.Object(
  {
    IceServerList: Type.Optional(
      Type.Intersect([
        IceServerListSchema,
        Type.Any({ description: 'The list of ICE server information objects.' }),
      ]),
    ),
  },
  { ref: 'GetIceServerConfigResponse' },
)

export type GetIceServerConfigResponse = Static<typeof GetIceServerConfigResponseSchema>

export const InvalidClientExceptionSchema = Type.Any({ ref: 'InvalidClientException' })

export type InvalidClientException = Static<typeof InvalidClientExceptionSchema>

export const SessionExpiredExceptionSchema = Type.Any({ ref: 'SessionExpiredException' })

export type SessionExpiredException = Static<typeof SessionExpiredExceptionSchema>

export const ClientLimitExceededExceptionSchema = Type.Any({ ref: 'ClientLimitExceededException' })

export type ClientLimitExceededException = Static<typeof ClientLimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidArgumentExceptionSchema = Type.Any({ ref: 'InvalidArgumentException' })

export type InvalidArgumentException = Static<typeof InvalidArgumentExceptionSchema>

export const NotAuthorizedExceptionSchema = Type.Any({ ref: 'NotAuthorizedException' })

export type NotAuthorizedException = Static<typeof NotAuthorizedExceptionSchema>

export const AnswerSchema = Type.String({ ref: 'Answer', minLength: 1, maxLength: 10000 })

export type Answer = Static<typeof AnswerSchema>

export const SendAlexaOfferToMasterResponseSchema = Type.Object(
  {
    Answer: Type.Optional(
      Type.Intersect([
        AnswerSchema,
        Type.Any({ description: 'The base64-encoded SDP answer content.' }),
      ]),
    ),
  },
  { ref: 'SendAlexaOfferToMasterResponse' },
)

export type SendAlexaOfferToMasterResponse = Static<typeof SendAlexaOfferToMasterResponseSchema>

export const ClientIdSchema = Type.String({
  ref: 'ClientId',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type ClientId = Static<typeof ClientIdSchema>

export const ResourceARNSchema = Type.String({
  ref: 'ResourceARN',
  pattern: 'arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
  minLength: 1,
  maxLength: 1024,
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const ServiceSchema = Type.Literal('TURN', { ref: 'Service' })

export type Service = Static<typeof ServiceSchema>

export const GetIceServerConfigRequestSchema = Type.Object(
  {
    ChannelARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
      }),
    ]),
    ClientId: Type.Optional(
      Type.Intersect([
        ClientIdSchema,
        Type.Any({
          description:
            'Unique identifier for the viewer. Must be unique within the signaling channel.',
        }),
      ]),
    ),
    Service: Type.Optional(
      Type.Intersect([
        ServiceSchema,
        Type.Any({
          description:
            'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
        }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        UsernameSchema,
        Type.Any({ description: 'An optional user ID to be associated with the credentials.' }),
      ]),
    ),
  },
  { ref: 'GetIceServerConfigRequest' },
)

export type GetIceServerConfigRequest = Static<typeof GetIceServerConfigRequestSchema>

export const MessagePayloadSchema = Type.String({
  ref: 'MessagePayload',
  pattern: '[a-zA-Z0-9+/=]+',
  minLength: 1,
  maxLength: 10000,
})

export type MessagePayload = Static<typeof MessagePayloadSchema>

export const SendAlexaOfferToMasterRequestSchema = Type.Object(
  {
    ChannelARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The ARN of the signaling channel by which Alexa and the master peer communicate.',
      }),
    ]),
    SenderClientId: Type.Intersect([
      ClientIdSchema,
      Type.Any({ description: 'The unique identifier for the sender client.' }),
    ]),
    MessagePayload: Type.Intersect([
      MessagePayloadSchema,
      Type.Any({ description: 'The base64-encoded SDP offer content.' }),
    ]),
  },
  { ref: 'SendAlexaOfferToMasterRequest' },
)

export type SendAlexaOfferToMasterRequest = Static<typeof SendAlexaOfferToMasterRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
