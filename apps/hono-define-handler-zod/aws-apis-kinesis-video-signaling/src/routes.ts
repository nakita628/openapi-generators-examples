import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UriSchema = z.string().min(1).max(256)

export type Uri = z.infer<typeof UriSchema>

export const UrisSchema = z.array(UriSchema)

export type Uris = z.infer<typeof UrisSchema>

export const UsernameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)

export type Username = z.infer<typeof UsernameSchema>

export const PasswordSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)

export type Password = z.infer<typeof PasswordSchema>

export const TtlSchema = z.int().min(30).max(86400)

export type Ttl = z.infer<typeof TtlSchema>

export const IceServerSchema = z
  .object({
    Uris: z
      .intersection(
        UrisSchema,
        z
          .any()
          .meta({
            description:
              'An array of URIs, in the form specified in the <a href="https://tools.ietf.org/html/draft-petithuguenin-behave-turn-uris-03">I-D.petithuguenin-behave-turn-uris</a> spec. These URIs provide the different addresses and/or protocols that can be used to reach the TURN server.',
          }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        UsernameSchema,
        z.any().meta({ description: 'A username to login to the ICE server.' }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        PasswordSchema,
        z.any().meta({ description: 'A password to login to the ICE server.' }),
      )
      .exactOptional(),
    Ttl: z
      .intersection(
        TtlSchema,
        z
          .any()
          .meta({
            description:
              'The period of time, in seconds, during which the username and password are valid.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure for the ICE server connection data.' })

export type IceServer = z.infer<typeof IceServerSchema>

export const IceServerListSchema = z.array(IceServerSchema)

export type IceServerList = z.infer<typeof IceServerListSchema>

export const GetIceServerConfigResponseSchema = z.object({
  IceServerList: z
    .intersection(
      IceServerListSchema,
      z.any().meta({ description: 'The list of ICE server information objects.' }),
    )
    .exactOptional(),
})

export type GetIceServerConfigResponse = z.infer<typeof GetIceServerConfigResponseSchema>

export const InvalidClientExceptionSchema = z.any()

export type InvalidClientException = z.infer<typeof InvalidClientExceptionSchema>

export const SessionExpiredExceptionSchema = z.any()

export type SessionExpiredException = z.infer<typeof SessionExpiredExceptionSchema>

export const ClientLimitExceededExceptionSchema = z.any()

export type ClientLimitExceededException = z.infer<typeof ClientLimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidArgumentExceptionSchema = z.any()

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const NotAuthorizedExceptionSchema = z.any()

export type NotAuthorizedException = z.infer<typeof NotAuthorizedExceptionSchema>

export const AnswerSchema = z.string().min(1).max(10000)

export type Answer = z.infer<typeof AnswerSchema>

export const SendAlexaOfferToMasterResponseSchema = z.object({
  Answer: z
    .intersection(
      AnswerSchema,
      z.any().meta({ description: 'The base64-encoded SDP answer content.' }),
    )
    .exactOptional(),
})

export type SendAlexaOfferToMasterResponse = z.infer<typeof SendAlexaOfferToMasterResponseSchema>

export const ClientIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)

export type ClientId = z.infer<typeof ClientIdSchema>

export const ResourceARNSchema = z
  .string()
  .regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
  .min(1)
  .max(1024)

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const ServiceSchema = z.literal('TURN')

export type Service = z.infer<typeof ServiceSchema>

export const GetIceServerConfigRequestSchema = z.object({
  ChannelARN: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
      }),
  ),
  ClientId: z
    .intersection(
      ClientIdSchema,
      z
        .any()
        .meta({
          description:
            'Unique identifier for the viewer. Must be unique within the signaling channel.',
        }),
    )
    .exactOptional(),
  Service: z
    .intersection(
      ServiceSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
        }),
    )
    .exactOptional(),
  Username: z
    .intersection(
      UsernameSchema,
      z.any().meta({ description: 'An optional user ID to be associated with the credentials.' }),
    )
    .exactOptional(),
})

export type GetIceServerConfigRequest = z.infer<typeof GetIceServerConfigRequestSchema>

export const MessagePayloadSchema = z
  .string()
  .regex(/[a-zA-Z0-9+\/=]+/)
  .min(1)
  .max(10000)

export type MessagePayload = z.infer<typeof MessagePayloadSchema>

export const SendAlexaOfferToMasterRequestSchema = z.object({
  ChannelARN: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the signaling channel by which Alexa and the master peer communicate.',
      }),
  ),
  SenderClientId: z.intersection(
    ClientIdSchema,
    z.any().meta({ description: 'The unique identifier for the sender client.' }),
  ),
  MessagePayload: z.intersection(
    MessagePayloadSchema,
    z.any().meta({ description: 'The base64-encoded SDP offer content.' }),
  ),
})

export type SendAlexaOfferToMasterRequest = z.infer<typeof SendAlexaOfferToMasterRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postV1GetIceServerConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ChannelARN: z
      .string()
      .regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
      }),
    ClientId: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'Unique identifier for the viewer. Must be unique within the signaling channel.',
      })
      .exactOptional(),
    Service: z
      .literal('TURN')
      .meta({
        description:
          'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
      })
      .exactOptional(),
    Username: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({ description: 'An optional user ID to be associated with the credentials.' })
      .exactOptional(),
  }),
  response: GetIceServerConfigResponseSchema,
})

export const postV1SendAlexaOfferToMasterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ChannelARN: z
      .string()
      .regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The ARN of the signaling channel by which Alexa and the master peer communicate.',
      }),
    SenderClientId: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({ description: 'The unique identifier for the sender client.' }),
    MessagePayload: z
      .string()
      .regex(/[a-zA-Z0-9+\/=]+/)
      .min(1)
      .max(10000)
      .meta({ description: 'The base64-encoded SDP offer content.' }),
  }),
  response: SendAlexaOfferToMasterResponseSchema,
})
