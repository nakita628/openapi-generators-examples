import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QueryObjectsInputSchema } from '../components'

export const xAmzTargetDataPipelineQueryObjectsHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.QueryObjects',
  sValidator(
    'query',
    z.object({ limit: z.string().exactOptional(), marker: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('DataPipeline.QueryObjects'),
    }),
  ),
  sValidator('json', QueryObjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
