import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListOfProtocolsSchema, ChannelRoleSchema } from '../components'

export const getSignalingChannelEndpointHandler = new Hono().post(
  '/getSignalingChannelEndpoint',
  sValidator(
    'header',
    v.partial(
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
  ),
  sValidator(
    'json',
    v.object({
      ChannelARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the signalling channel for which you want to get an endpoint.',
        ),
      ),
      SingleMasterChannelEndpointConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Protocols: v.intersect([
                ListOfProtocolsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'This property is used to determine the nature of communication over this <code>SINGLE_MASTER</code> signaling channel. If <code>WSS</code> is specified, this API returns a websocket endpoint. If <code>HTTPS</code> is specified, this API returns an <code>HTTPS</code> endpoint.',
                  ),
                ),
              ]),
              Role: v.intersect([
                ChannelRoleSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'This property is used to determine messaging permissions in this <code>SINGLE_MASTER</code> signaling channel. If <code>MASTER</code> is specified, this API returns an endpoint that a client can use to receive offers from and send answers to any of the viewers on this signaling channel. If <code>VIEWER</code> is specified, this API returns an endpoint that a client can use only to send offers to another <code>MASTER</code> client on this signaling channel. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
