import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListTagsForResourceRequestSchema } from '../components'

export const xAmzTargetOpsWorksCmV20161101ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('OpsWorksCM_V2016_11_01.ListTagsForResource'),
    }),
  ),
  sValidator('json', ListTagsForResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
