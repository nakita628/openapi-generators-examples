import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const putMetadataHandler = new Hono().post(
  '/PutMetadata',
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
      channelArn: z
        .string()
        .regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
        .min(1)
        .max(128)
        .meta({
          description:
            'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
        }),
      metadata: z
        .string()
        .min(1)
        .meta({ description: 'Metadata to insert into the stream. Maximum: 1 KB per request.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
