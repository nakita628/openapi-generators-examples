import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagKeySchema } from '../components'

export const untagHandler = new Hono().post(
  '/untag',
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
      resourceArn: z.string().meta({ description: 'The ARN of the resource.' }),
      tagKeys: z
        .array(TagKeySchema)
        .meta({ description: 'A list of the keys of the tags to be removed from the resource.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
