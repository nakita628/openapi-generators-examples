import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagKeySchema } from '../components'

export const tagsOperationUntagResourceHandler = new Hono().post(
  '/tags#operation=untag-resource',
  sValidator('query', z.object({ operation: z.literal('untag-resource') })),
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
        .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .min(1)
        .max(1024)
        .meta({ description: 'The resource ARN.' }),
      TagKeys: z.array(TagKeySchema).min(1).max(50).meta({ description: 'The tag keys.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
