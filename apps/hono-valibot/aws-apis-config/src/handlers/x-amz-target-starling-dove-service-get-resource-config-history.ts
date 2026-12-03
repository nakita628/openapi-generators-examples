import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetResourceConfigHistoryRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceGetResourceConfigHistoryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory',
  sValidator('query', v.partial(v.object({ limit: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('StarlingDoveService.GetResourceConfigHistory'),
    }),
  ),
  sValidator('json', GetResourceConfigHistoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
