import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GetIceServerConfigResponseSchema,
  InvalidClientExceptionSchema,
  SessionExpiredExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidArgumentExceptionSchema,
  NotAuthorizedExceptionSchema,
  SendAlexaOfferToMasterResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/get-ice-server-config',
    describeRoute({
      operationId: 'GetIceServerConfig',
      description:
        '<p>Gets the Interactive Connectivity Establishment (ICE) server configuration information, including URIs, username, and password which can be used to configure the WebRTC connection. The ICE component uses this configuration information to setup the WebRTC connection, including authenticating with the Traversal Using Relays around NAT (TURN) relay server. </p> <p>TURN is a protocol that is used to improve the connectivity of peer-to-peer applications. By providing a cloud-based relay service, TURN ensures that a connection can be established even when one or more peers are incapable of a direct peer-to-peer connection. For more information, see <a href="https://tools.ietf.org/html/draft-uberti-rtcweb-turn-rest-00">A REST API For Access To TURN Services</a>.</p> <p> You can invoke this API to establish a fallback mechanism in case either of the peers is unable to establish a direct peer-to-peer connection over a signaling channel. You must specify either a signaling channel ARN or the client ID in order to invoke this API.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetIceServerConfigResponseSchema) } },
        },
        '480': {
          description: 'InvalidClientException',
          content: { 'application/json': { schema: resolver(InvalidClientExceptionSchema) } },
        },
        '481': {
          description: 'SessionExpiredException',
          content: { 'application/json': { schema: resolver(SessionExpiredExceptionSchema) } },
        },
        '482': {
          description: 'ClientLimitExceededException',
          content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '485': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/send-alexa-offer-to-master',
    describeRoute({
      operationId: 'SendAlexaOfferToMaster',
      description:
        'This API allows you to connect WebRTC-enabled devices with Alexa display devices. When invoked, it sends the Alexa Session Description Protocol (SDP) offer to the master peer. The offer is delivered as soon as the master is connected to the specified signaling channel. This API returns the SDP answer from the connected master. If the master is not connected to the signaling channel, redelivery requests are made until the message expires.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SendAlexaOfferToMasterResponseSchema) },
          },
        },
        '480': {
          description: 'ClientLimitExceededException',
          content: { 'application/json': { schema: resolver(ClientLimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
        },
        '483': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
