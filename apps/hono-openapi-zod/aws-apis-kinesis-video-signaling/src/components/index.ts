import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const UriSchema = z.string().min(1).max(256).meta({ ref: 'Uri' })

export type Uri = z.infer<typeof UriSchema>

export const UrisSchema = z.array(UriSchema).meta({ ref: 'Uris' })

export type Uris = z.infer<typeof UrisSchema>

export const UsernameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'Username' })

export type Username = z.infer<typeof UsernameSchema>

export const PasswordSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'Password' })

export type Password = z.infer<typeof PasswordSchema>

export const TtlSchema = z.int().min(30).max(86400).meta({ ref: 'Ttl' })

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
  .meta({ ref: 'IceServer' })

export type IceServer = z.infer<typeof IceServerSchema>

export const IceServerListSchema = z.array(IceServerSchema).meta({ ref: 'IceServerList' })

export type IceServerList = z.infer<typeof IceServerListSchema>

export const GetIceServerConfigResponseSchema = z
  .object({
    IceServerList: z
      .intersection(
        IceServerListSchema,
        z.any().meta({ description: 'The list of ICE server information objects.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetIceServerConfigResponse' })

export type GetIceServerConfigResponse = z.infer<typeof GetIceServerConfigResponseSchema>

export const InvalidClientExceptionSchema = z.any().meta({ ref: 'InvalidClientException' })

export type InvalidClientException = z.infer<typeof InvalidClientExceptionSchema>

export const SessionExpiredExceptionSchema = z.any().meta({ ref: 'SessionExpiredException' })

export type SessionExpiredException = z.infer<typeof SessionExpiredExceptionSchema>

export const ClientLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ClientLimitExceededException' })

export type ClientLimitExceededException = z.infer<typeof ClientLimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidArgumentExceptionSchema = z.any().meta({ ref: 'InvalidArgumentException' })

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const NotAuthorizedExceptionSchema = z.any().meta({ ref: 'NotAuthorizedException' })

export type NotAuthorizedException = z.infer<typeof NotAuthorizedExceptionSchema>

export const AnswerSchema = z.string().min(1).max(10000).meta({ ref: 'Answer' })

export type Answer = z.infer<typeof AnswerSchema>

export const SendAlexaOfferToMasterResponseSchema = z
  .object({
    Answer: z
      .intersection(
        AnswerSchema,
        z.any().meta({ description: 'The base64-encoded SDP answer content.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendAlexaOfferToMasterResponse' })

export type SendAlexaOfferToMasterResponse = z.infer<typeof SendAlexaOfferToMasterResponseSchema>

export const ClientIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'ClientId' })

export type ClientId = z.infer<typeof ClientIdSchema>

export const ResourceARNSchema = z
  .string()
  .regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
  .min(1)
  .max(1024)
  .meta({ ref: 'ResourceARN' })

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const ServiceSchema = z.literal('TURN').meta({ ref: 'Service' })

export type Service = z.infer<typeof ServiceSchema>

export const GetIceServerConfigRequestSchema = z
  .object({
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
  .meta({ ref: 'GetIceServerConfigRequest' })

export type GetIceServerConfigRequest = z.infer<typeof GetIceServerConfigRequestSchema>

export const MessagePayloadSchema = z
  .string()
  .regex(/[a-zA-Z0-9+\/=]+/)
  .min(1)
  .max(10000)
  .meta({ ref: 'MessagePayload' })

export type MessagePayload = z.infer<typeof MessagePayloadSchema>

export const SendAlexaOfferToMasterRequestSchema = z
  .object({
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
  .meta({ ref: 'SendAlexaOfferToMasterRequest' })

export type SendAlexaOfferToMasterRequest = z.infer<typeof SendAlexaOfferToMasterRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
