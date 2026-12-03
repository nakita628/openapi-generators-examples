import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ResourceARNSchema, MediaStorageConfigurationStatusSchema } from '../components'

export const updateMediaStorageConfigurationHandler = new Hono().post(
  '/updateMediaStorageConfiguration',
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
        .meta({ description: 'The Amazon Resource Name (ARN) of the channel.' }),
      MediaStorageConfiguration: z
        .object({
          StreamARN: z
            .intersection(
              ResourceARNSchema,
              z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stream ' }),
            )
            .exactOptional(),
          Status: z
            .intersection(
              MediaStorageConfigurationStatusSchema,
              z.any().meta({ description: 'The status of the media storage configuration.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A structure that encapsulates, or contains, the media storage configuration properties.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
