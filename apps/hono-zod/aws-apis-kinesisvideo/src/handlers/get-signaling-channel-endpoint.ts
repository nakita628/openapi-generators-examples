import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListOfProtocolsSchema, ChannelRoleSchema } from '../components'

export const getSignalingChannelEndpointHandler = new Hono().post(
  '/getSignalingChannelEndpoint',
  sValidator(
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
  sValidator(
    'json',
    z.object({
      ChannelARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the signalling channel for which you want to get an endpoint.',
        }),
      SingleMasterChannelEndpointConfiguration: z
        .object({
          Protocols: z
            .intersection(
              ListOfProtocolsSchema,
              z
                .any()
                .meta({
                  description:
                    'This property is used to determine the nature of communication over this <code>SINGLE_MASTER</code> signaling channel. If <code>WSS</code> is specified, this API returns a websocket endpoint. If <code>HTTPS</code> is specified, this API returns an <code>HTTPS</code> endpoint.',
                }),
            )
            .exactOptional(),
          Role: z
            .intersection(
              ChannelRoleSchema,
              z
                .any()
                .meta({
                  description:
                    'This property is used to determine messaging permissions in this <code>SINGLE_MASTER</code> signaling channel. If <code>MASTER</code> is specified, this API returns an endpoint that a client can use to receive offers from and send answers to any of the viewers on this signaling channel. If <code>VIEWER</code> is specified, this API returns an endpoint that a client can use only to send offers to another <code>MASTER</code> client on this signaling channel. ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
