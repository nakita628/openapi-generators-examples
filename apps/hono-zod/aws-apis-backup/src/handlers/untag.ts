import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema } from '../components'

export const untagHandler = new Hono().post(
  '/untag/:resourceArn',
  sValidator('param', z.object({ resourceArn: z.string() })),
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
      TagKeyList: z
        .array(StringSchema)
        .meta({
          description: 'A list of keys to identify which key-value tags to remove from a resource.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
