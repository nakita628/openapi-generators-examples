import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetIceServerConfigResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'SessionExpiredException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SessionExpiredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ClientLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClientLimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'NotAuthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotAuthorizedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ChannelARN: Type.String({
            pattern: 'arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
            minLength: 1,
            maxLength: 1024,
            description:
              'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
          }),
          ClientId: Type.Optional(
            Type.String({
              pattern: '[a-zA-Z0-9_.-]+',
              minLength: 1,
              maxLength: 256,
              description:
                'Unique identifier for the viewer. Must be unique within the signaling channel.',
            }),
          ),
          Service: Type.Optional(
            Type.Literal('TURN', {
              description:
                'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
            }),
          ),
          Username: Type.Optional(
            Type.String({
              pattern: '[a-zA-Z0-9_.-]+',
              minLength: 1,
              maxLength: 256,
              description: 'An optional user ID to be associated with the credentials.',
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SendAlexaOfferToMasterResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ClientLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClientLimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotAuthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotAuthorizedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ChannelARN: Type.String({
            pattern: 'arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
            minLength: 1,
            maxLength: 1024,
            description:
              'The ARN of the signaling channel by which Alexa and the master peer communicate.',
          }),
          SenderClientId: Type.String({
            pattern: '[a-zA-Z0-9_.-]+',
            minLength: 1,
            maxLength: 256,
            description: 'The unique identifier for the sender client.',
          }),
          MessagePayload: Type.String({
            pattern: '[a-zA-Z0-9+/=]+',
            minLength: 1,
            maxLength: 10000,
            description: 'The base64-encoded SDP offer content.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
