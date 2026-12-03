import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MessageTtlSecondsSchema } from '../components'

export const updateSignalingChannelHandler = new Hono().post(
  '/updateSignalingChannel',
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
            'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
        }),
      CurrentVersion: z
        .string()
        .regex(/[a-zA-Z0-9]+/)
        .min(1)
        .max(64)
        .meta({
          description: 'The current version of the signaling channel that you want to update.',
        }),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
