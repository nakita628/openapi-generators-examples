import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UriSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Uri = typeof UriSchema.infer

export const UrisSchema = type(UriSchema).array()

export type Uris = typeof UrisSchema.infer

export const UsernameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Username = typeof UsernameSchema.infer

export const PasswordSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Password = typeof PasswordSchema.infer

export const TtlSchema = type('number.integer >= 30 & number.integer <= 86400')

export type Ttl = typeof TtlSchema.infer

export const IceServerSchema = type({
  'Uris?': type(UrisSchema).and(
    type('unknown').describe(
      'An array of URIs, in the form specified in the <a href="https://tools.ietf.org/html/draft-petithuguenin-behave-turn-uris-03">I-D.petithuguenin-behave-turn-uris</a> spec. These URIs provide the different addresses and/or protocols that can be used to reach the TURN server.',
    ),
  ),
  'Username?': type(UsernameSchema).and(
    type('unknown').describe('A username to login to the ICE server.'),
  ),
  'Password?': type(PasswordSchema).and(
    type('unknown').describe('A password to login to the ICE server.'),
  ),
  'Ttl?': type(TtlSchema).and(
    type('unknown').describe(
      'The period of time, in seconds, during which the username and password are valid.',
    ),
  ),
}).describe('A structure for the ICE server connection data.')

export type IceServer = typeof IceServerSchema.infer

export const IceServerListSchema = type(IceServerSchema).array()

export type IceServerList = typeof IceServerListSchema.infer

export const GetIceServerConfigResponseSchema = type({
  'IceServerList?': type(IceServerListSchema).and(
    type('unknown').describe('The list of ICE server information objects.'),
  ),
})

export type GetIceServerConfigResponse = typeof GetIceServerConfigResponseSchema.infer

export const InvalidClientExceptionSchema = type('unknown')

export type InvalidClientException = typeof InvalidClientExceptionSchema.infer

export const SessionExpiredExceptionSchema = type('unknown')

export type SessionExpiredException = typeof SessionExpiredExceptionSchema.infer

export const ClientLimitExceededExceptionSchema = type('unknown')

export type ClientLimitExceededException = typeof ClientLimitExceededExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidArgumentExceptionSchema = type('unknown')

export type InvalidArgumentException = typeof InvalidArgumentExceptionSchema.infer

export const NotAuthorizedExceptionSchema = type('unknown')

export type NotAuthorizedException = typeof NotAuthorizedExceptionSchema.infer

export const AnswerSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type Answer = typeof AnswerSchema.infer

export const SendAlexaOfferToMasterResponseSchema = type({
  'Answer?': type(AnswerSchema).and(
    type('unknown').describe('The base64-encoded SDP answer content.'),
  ),
})

export type SendAlexaOfferToMasterResponse = typeof SendAlexaOfferToMasterResponseSchema.infer

export const ClientIdSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ClientId = typeof ClientIdSchema.infer

export const ResourceARNSchema = type('string')
  .and(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ResourceARN = typeof ResourceARNSchema.infer

export const ServiceSchema = type("'TURN'")

export type Service = typeof ServiceSchema.infer

export const GetIceServerConfigRequestSchema = type({
  ChannelARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
    ),
  ),
  'ClientId?': type(ClientIdSchema).and(
    type('unknown').describe(
      'Unique identifier for the viewer. Must be unique within the signaling channel.',
    ),
  ),
  'Service?': type(ServiceSchema).and(
    type('unknown').describe(
      'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
    ),
  ),
  'Username?': type(UsernameSchema).and(
    type('unknown').describe('An optional user ID to be associated with the credentials.'),
  ),
})

export type GetIceServerConfigRequest = typeof GetIceServerConfigRequestSchema.infer

export const MessagePayloadSchema = type('string')
  .and(/[a-zA-Z0-9+\/=]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type MessagePayload = typeof MessagePayloadSchema.infer

export const SendAlexaOfferToMasterRequestSchema = type({
  ChannelARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The ARN of the signaling channel by which Alexa and the master peer communicate.',
    ),
  ),
  SenderClientId: type(ClientIdSchema).and(
    type('unknown').describe('The unique identifier for the sender client.'),
  ),
  MessagePayload: type(MessagePayloadSchema).and(
    type('unknown').describe('The base64-encoded SDP offer content.'),
  ),
})

export type SendAlexaOfferToMasterRequest = typeof SendAlexaOfferToMasterRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postV1GetIceServerConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ChannelARN: type('string')
        .and(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
        ),
      'ClientId?': type('string')
        .and(/[a-zA-Z0-9_.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Unique identifier for the viewer. Must be unique within the signaling channel.'),
      'Service?': type("'TURN'").describe(
        'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
      ),
      'Username?': type('string')
        .and(/[a-zA-Z0-9_.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('An optional user ID to be associated with the credentials.'),
    })['~standard'],
  },
  response: { '~standard': GetIceServerConfigResponseSchema['~standard'] },
})

export const postV1SendAlexaOfferToMasterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ChannelARN: type('string')
        .and(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The ARN of the signaling channel by which Alexa and the master peer communicate.',
        ),
      SenderClientId: type('string')
        .and(/[a-zA-Z0-9_.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The unique identifier for the sender client.'),
      MessagePayload: type('string')
        .and(/[a-zA-Z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('The base64-encoded SDP offer content.'),
    })['~standard'],
  },
  response: { '~standard': SendAlexaOfferToMasterResponseSchema['~standard'] },
})
