import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MessageTtlSecondsSchema, TagSchema } from '../components'

export const createSignalingChannelHandler = new Hono().post(
  '/createSignalingChannel',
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
      ChannelName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({
          description:
            'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
        }),
      ChannelType: z
        .enum(['SINGLE_MASTER', 'FULL_MESH'])
        .meta({
          description:
            'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
        })
        .exactOptional(),
      SingleMasterConfiguration: z
        .object({
          MessageTtlSeconds: z
            .intersection(
              MessageTtlSecondsSchema,
              z
                .any()
                .meta({
                  description:
                    'The period of time a signaling channel retains undelivered messages before they are discarded.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
        })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(50)
        .meta({
          description:
            'A set of tags (key-value pairs) that you want to associate with this channel.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
