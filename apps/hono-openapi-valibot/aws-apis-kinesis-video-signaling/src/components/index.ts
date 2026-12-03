import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const UriSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'Uri' }),
)

export type Uri = v.InferOutput<typeof UriSchema>

export const UrisSchema = v.pipe(v.array(UriSchema), v.metadata({ ref: 'Uris' }))

export type Uris = v.InferOutput<typeof UrisSchema>

export const UsernameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'Username' }),
)

export type Username = v.InferOutput<typeof UsernameSchema>

export const PasswordSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'Password' }),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const TtlSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(86400)),
  v.metadata({ ref: 'Ttl' }),
)

export type Ttl = v.InferOutput<typeof TtlSchema>

export const IceServerSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'IceServer' }),
)

export type IceServer = v.InferOutput<typeof IceServerSchema>

export const IceServerListSchema = v.pipe(
  v.array(IceServerSchema),
  v.metadata({ ref: 'IceServerList' }),
)

export type IceServerList = v.InferOutput<typeof IceServerListSchema>

export const GetIceServerConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      IceServerList: v.intersect([
        IceServerListSchema,
        v.pipe(v.any(), v.description('The list of ICE server information objects.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetIceServerConfigResponse' }),
)

export type GetIceServerConfigResponse = v.InferOutput<typeof GetIceServerConfigResponseSchema>

export const InvalidClientExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidClientException' }),
)

export type InvalidClientException = v.InferOutput<typeof InvalidClientExceptionSchema>

export const SessionExpiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SessionExpiredException' }),
)

export type SessionExpiredException = v.InferOutput<typeof SessionExpiredExceptionSchema>

export const ClientLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ClientLimitExceededException' }),
)

export type ClientLimitExceededException = v.InferOutput<typeof ClientLimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidArgumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidArgumentException' }),
)

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const NotAuthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NotAuthorizedException' }),
)

export type NotAuthorizedException = v.InferOutput<typeof NotAuthorizedExceptionSchema>

export const AnswerSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
  v.metadata({ ref: 'Answer' }),
)

export type Answer = v.InferOutput<typeof AnswerSchema>

export const SendAlexaOfferToMasterResponseSchema = v.pipe(
  v.partial(
    v.object({
      Answer: v.intersect([
        AnswerSchema,
        v.pipe(v.any(), v.description('The base64-encoded SDP answer content.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SendAlexaOfferToMasterResponse' }),
)

export type SendAlexaOfferToMasterResponse = v.InferOutput<
  typeof SendAlexaOfferToMasterResponseSchema
>

export const ClientIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ClientId' }),
)

export type ClientId = v.InferOutput<typeof ClientIdSchema>

export const ResourceARNSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'ResourceARN' }),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const ServiceSchema = v.pipe(v.literal('TURN'), v.metadata({ ref: 'Service' }))

export type Service = v.InferOutput<typeof ServiceSchema>

export const GetIceServerConfigRequestSchema = v.pipe(
  v.object({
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
        v.pipe(
          v.any(),
          v.description('An optional user ID to be associated with the credentials.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetIceServerConfigRequest' }),
)

export type GetIceServerConfigRequest = v.InferOutput<typeof GetIceServerConfigRequestSchema>

export const MessagePayloadSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(10000)),
  v.metadata({ ref: 'MessagePayload' }),
)

export type MessagePayload = v.InferOutput<typeof MessagePayloadSchema>

export const SendAlexaOfferToMasterRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SendAlexaOfferToMasterRequest' }),
)

export type SendAlexaOfferToMasterRequest = v.InferOutput<
  typeof SendAlexaOfferToMasterRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
