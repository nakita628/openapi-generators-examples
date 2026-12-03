import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListS3ResourcesRequestSchema } from '../components'

export const xAmzTargetMacieServiceListS3ResourcesHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.ListS3Resources',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('MacieService.ListS3Resources'),
    }),
  ),
  sValidator('json', ListS3ResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
