import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListResourceTagsRequestSchema } from '../components'

export const xAmzTargetTrentServiceListResourceTagsHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ListResourceTags',
  sValidator(
    'query',
    z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('TrentService.ListResourceTags'),
    }),
  ),
  sValidator('json', ListResourceTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
