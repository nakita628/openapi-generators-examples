import { Type, type Static } from 'typebox'

export const UriSchema = Type.String({ minLength: 1, maxLength: 256 })

export type Uri = Static<typeof UriSchema>

export const UrisSchema = Type.Array(UriSchema)

export type Uris = Static<typeof UrisSchema>

export const UsernameSchema = Type.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type Username = Static<typeof UsernameSchema>

export const PasswordSchema = Type.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type Password = Static<typeof PasswordSchema>

export const TtlSchema = Type.Integer({ minimum: 30, maximum: 86400 })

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
  { description: 'A structure for the ICE server connection data.' },
)

export type IceServer = Static<typeof IceServerSchema>

export const IceServerListSchema = Type.Array(IceServerSchema)

export type IceServerList = Static<typeof IceServerListSchema>

export const GetIceServerConfigResponseSchema = Type.Object({
  IceServerList: Type.Optional(
    Type.Intersect([
      IceServerListSchema,
      Type.Any({ description: 'The list of ICE server information objects.' }),
    ]),
  ),
})

export type GetIceServerConfigResponse = Static<typeof GetIceServerConfigResponseSchema>

export const InvalidClientExceptionSchema = Type.Any()

export type InvalidClientException = Static<typeof InvalidClientExceptionSchema>

export const SessionExpiredExceptionSchema = Type.Any()

export type SessionExpiredException = Static<typeof SessionExpiredExceptionSchema>

export const ClientLimitExceededExceptionSchema = Type.Any()

export type ClientLimitExceededException = Static<typeof ClientLimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidArgumentExceptionSchema = Type.Any()

export type InvalidArgumentException = Static<typeof InvalidArgumentExceptionSchema>

export const NotAuthorizedExceptionSchema = Type.Any()

export type NotAuthorizedException = Static<typeof NotAuthorizedExceptionSchema>

export const AnswerSchema = Type.String({ minLength: 1, maxLength: 10000 })

export type Answer = Static<typeof AnswerSchema>

export const SendAlexaOfferToMasterResponseSchema = Type.Object({
  Answer: Type.Optional(
    Type.Intersect([
      AnswerSchema,
      Type.Any({ description: 'The base64-encoded SDP answer content.' }),
    ]),
  ),
})

export type SendAlexaOfferToMasterResponse = Static<typeof SendAlexaOfferToMasterResponseSchema>

export const ClientIdSchema = Type.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type ClientId = Static<typeof ClientIdSchema>

export const ResourceARNSchema = Type.String({
  pattern: 'arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
  minLength: 1,
  maxLength: 1024,
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const ServiceSchema = Type.Literal('TURN')

export type Service = Static<typeof ServiceSchema>

export const GetIceServerConfigRequestSchema = Type.Object({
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
})

export type GetIceServerConfigRequest = Static<typeof GetIceServerConfigRequestSchema>

export const MessagePayloadSchema = Type.String({
  pattern: '[a-zA-Z0-9+/=]+',
  minLength: 1,
  maxLength: 10000,
})

export type MessagePayload = Static<typeof MessagePayloadSchema>

export const SendAlexaOfferToMasterRequestSchema = Type.Object({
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
})

export type SendAlexaOfferToMasterRequest = Static<typeof SendAlexaOfferToMasterRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
