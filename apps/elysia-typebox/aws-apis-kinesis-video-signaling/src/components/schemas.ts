import { t } from 'elysia'

export const UriSchema = t.String({ minLength: 1, maxLength: 256 })

export const UrisSchema = t.Array(UriSchema)

export const UsernameSchema = t.String({ pattern: '[a-zA-Z0-9_.-]+', minLength: 1, maxLength: 256 })

export const PasswordSchema = t.String({ pattern: '[a-zA-Z0-9_.-]+', minLength: 1, maxLength: 256 })

export const TtlSchema = t.Integer({ minimum: 30, maximum: 86400 })

export const IceServerSchema = t.Object(
  {
    Uris: t.Optional(t.Intersect([UrisSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([UsernameSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([PasswordSchema, t.Unknown()])),
    Ttl: t.Optional(t.Intersect([TtlSchema, t.Unknown()])),
  },
  { description: 'A structure for the ICE server connection data.' },
)

export const IceServerListSchema = t.Array(IceServerSchema)

export const GetIceServerConfigResponseSchema = t.Object({
  IceServerList: t.Optional(t.Intersect([IceServerListSchema, t.Unknown()])),
})

export const InvalidClientExceptionSchema = t.Unknown()

export const SessionExpiredExceptionSchema = t.Unknown()

export const ClientLimitExceededExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidArgumentExceptionSchema = t.Unknown()

export const NotAuthorizedExceptionSchema = t.Unknown()

export const AnswerSchema = t.String({ minLength: 1, maxLength: 10000 })

export const SendAlexaOfferToMasterResponseSchema = t.Object({
  Answer: t.Optional(t.Intersect([AnswerSchema, t.Unknown()])),
})

export const ClientIdSchema = t.String({ pattern: '[a-zA-Z0-9_.-]+', minLength: 1, maxLength: 256 })

export const ResourceARNSchema = t.String({
  pattern: 'arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
  minLength: 1,
  maxLength: 1024,
})

export const ServiceSchema = t.Literal('TURN')

export const GetIceServerConfigRequestSchema = t.Object(
  {
    ChannelARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    ClientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
    Service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([UsernameSchema, t.Unknown()])),
  },
  { title: 'GetIceServerConfigRequest' },
)

export const MessagePayloadSchema = t.String({
  pattern: '[a-zA-Z0-9+/=]+',
  minLength: 1,
  maxLength: 10000,
})

export const SendAlexaOfferToMasterRequestSchema = t.Object(
  {
    ChannelARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    SenderClientId: t.Intersect([ClientIdSchema, t.Unknown()]),
    MessagePayload: t.Intersect([MessagePayloadSchema, t.Unknown()]),
  },
  { title: 'SendAlexaOfferToMasterRequest' },
)
