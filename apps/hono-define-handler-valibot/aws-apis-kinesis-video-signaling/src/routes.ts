import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UriSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type Uri = v.InferOutput<typeof UriSchema>

export const UrisSchema = v.array(UriSchema)

export type Uris = v.InferOutput<typeof UrisSchema>

export const UsernameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type Username = v.InferOutput<typeof UsernameSchema>

export const PasswordSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const TtlSchema = v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(86400))

export type Ttl = v.InferOutput<typeof TtlSchema>

export const IceServerSchema = v.pipe(
  v.partial(
    v.object({
      Uris: v.intersect([
        UrisSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of URIs, in the form specified in the <a href="https://tools.ietf.org/html/draft-petithuguenin-behave-turn-uris-03">I-D.petithuguenin-behave-turn-uris</a> spec. These URIs provide the different addresses and/or protocols that can be used to reach the TURN server.',
          ),
        ),
      ]),
      Username: v.intersect([
        UsernameSchema,
        v.pipe(v.any(), v.description('A username to login to the ICE server.')),
      ]),
      Password: v.intersect([
        PasswordSchema,
        v.pipe(v.any(), v.description('A password to login to the ICE server.')),
      ]),
      Ttl: v.intersect([
        TtlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The period of time, in seconds, during which the username and password are valid.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A structure for the ICE server connection data.'),
)

export type IceServer = v.InferOutput<typeof IceServerSchema>

export const IceServerListSchema = v.array(IceServerSchema)

export type IceServerList = v.InferOutput<typeof IceServerListSchema>

export const GetIceServerConfigResponseSchema = v.partial(
  v.object({
    IceServerList: v.intersect([
      IceServerListSchema,
      v.pipe(v.any(), v.description('The list of ICE server information objects.')),
    ]),
  }),
)

export type GetIceServerConfigResponse = v.InferOutput<typeof GetIceServerConfigResponseSchema>

export const InvalidClientExceptionSchema = v.any()

export type InvalidClientException = v.InferOutput<typeof InvalidClientExceptionSchema>

export const SessionExpiredExceptionSchema = v.any()

export type SessionExpiredException = v.InferOutput<typeof SessionExpiredExceptionSchema>

export const ClientLimitExceededExceptionSchema = v.any()

export type ClientLimitExceededException = v.InferOutput<typeof ClientLimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidArgumentExceptionSchema = v.any()

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const NotAuthorizedExceptionSchema = v.any()

export type NotAuthorizedException = v.InferOutput<typeof NotAuthorizedExceptionSchema>

export const AnswerSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000))

export type Answer = v.InferOutput<typeof AnswerSchema>

export const SendAlexaOfferToMasterResponseSchema = v.partial(
  v.object({
    Answer: v.intersect([
      AnswerSchema,
      v.pipe(v.any(), v.description('The base64-encoded SDP answer content.')),
    ]),
  }),
)

export type SendAlexaOfferToMasterResponse = v.InferOutput<
  typeof SendAlexaOfferToMasterResponseSchema
>

export const ClientIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ClientId = v.InferOutput<typeof ClientIdSchema>

export const ResourceARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const ServiceSchema = v.literal('TURN')

export type Service = v.InferOutput<typeof ServiceSchema>

export const GetIceServerConfigRequestSchema = v.object({
  ChannelARN: v.intersect([
    ResourceARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
      ),
    ),
  ]),
  ClientId: v.optional(
    v.intersect([
      ClientIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique identifier for the viewer. Must be unique within the signaling channel.',
        ),
      ),
    ]),
  ),
  Service: v.optional(
    v.intersect([
      ServiceSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
        ),
      ),
    ]),
  ),
  Username: v.optional(
    v.intersect([
      UsernameSchema,
      v.pipe(v.any(), v.description('An optional user ID to be associated with the credentials.')),
    ]),
  ),
})

export type GetIceServerConfigRequest = v.InferOutput<typeof GetIceServerConfigRequestSchema>

export const MessagePayloadSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9+\/=]+/),
  v.minCodePoints(1),
  v.maxCodePoints(10000),
)

export type MessagePayload = v.InferOutput<typeof MessagePayloadSchema>

export const SendAlexaOfferToMasterRequestSchema = v.object({
  ChannelARN: v.intersect([
    ResourceARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the signaling channel by which Alexa and the master peer communicate.',
      ),
    ),
  ]),
  SenderClientId: v.intersect([
    ClientIdSchema,
    v.pipe(v.any(), v.description('The unique identifier for the sender client.')),
  ]),
  MessagePayload: v.intersect([
    MessagePayloadSchema,
    v.pipe(v.any(), v.description('The base64-encoded SDP offer content.')),
  ]),
})

export type SendAlexaOfferToMasterRequest = v.InferOutput<
  typeof SendAlexaOfferToMasterRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postV1GetIceServerConfigHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ChannelARN: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
        v.minCodePoints(1),
        v.maxCodePoints(1024),
      ),
      v.description(
        'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
      ),
    ),
    ClientId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'Unique identifier for the viewer. Must be unique within the signaling channel.',
        ),
      ),
    ),
    Service: v.optional(
      v.pipe(
        v.literal('TURN'),
        v.description(
          'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
        ),
      ),
    ),
    Username: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('An optional user ID to be associated with the credentials.'),
      ),
    ),
  }),
  response: GetIceServerConfigResponseSchema,
})

export const postV1SendAlexaOfferToMasterHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ChannelARN: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
        v.minCodePoints(1),
        v.maxCodePoints(1024),
      ),
      v.description(
        'The ARN of the signaling channel by which Alexa and the master peer communicate.',
      ),
    ),
    SenderClientId: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The unique identifier for the sender client.'),
    ),
    MessagePayload: v.pipe(
      v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(10000)),
      v.description('The base64-encoded SDP offer content.'),
    ),
  }),
  response: SendAlexaOfferToMasterResponseSchema,
})
