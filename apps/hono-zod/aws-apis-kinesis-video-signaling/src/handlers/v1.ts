import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .post(
    '/v1/get-ice-server-config',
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
