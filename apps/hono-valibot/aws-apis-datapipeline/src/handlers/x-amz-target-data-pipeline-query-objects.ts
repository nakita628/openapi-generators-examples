import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { QueryObjectsInputSchema } from '../components'

export const xAmzTargetDataPipelineQueryObjectsHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.QueryObjects',
  sValidator('query', v.partial(v.object({ limit: v.string(), marker: v.string() }))),
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DataPipeline.QueryObjects'),
    }),
  ),
  sValidator('json', QueryObjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
