import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagKeySchema } from '../components'

export const untagResourceHandler = new Hono().post(
  '/UntagResource',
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
      ResourceARN: z
        .string()
        .min(1)
        .max(1011)
        .meta({
          description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
        }),
      TagKeys: z
        .array(TagKeySchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
