import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListOfProtocolsSchema, ChannelRoleSchema } from '../components'

export const getSignalingChannelEndpointHandler = new Hono().post(
  '/getSignalingChannelEndpoint',
  tbValidator(
    'header',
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
  tbValidator(
    'json',
    Type.Object({
      ChannelARN: Type.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          'The Amazon Resource Name (ARN) of the signalling channel for which you want to get an endpoint.',
      }),
      SingleMasterChannelEndpointConfiguration: Type.Optional(
        Type.Object(
          {
            Protocols: Type.Optional(
              Type.Intersect([
                ListOfProtocolsSchema,
                Type.Any({
                  description:
                    'This property is used to determine the nature of communication over this <code>SINGLE_MASTER</code> signaling channel. If <code>WSS</code> is specified, this API returns a websocket endpoint. If <code>HTTPS</code> is specified, this API returns an <code>HTTPS</code> endpoint.',
                }),
              ]),
            ),
            Role: Type.Optional(
              Type.Intersect([
                ChannelRoleSchema,
                Type.Any({
                  description:
                    'This property is used to determine messaging permissions in this <code>SINGLE_MASTER</code> signaling channel. If <code>MASTER</code> is specified, this API returns an endpoint that a client can use to receive offers from and send answers to any of the viewers on this signaling channel. If <code>VIEWER</code> is specified, this API returns an endpoint that a client can use only to send offers to another <code>MASTER</code> client on this signaling channel. ',
                }),
              ]),
            ),
          },
          {
            description:
              'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
