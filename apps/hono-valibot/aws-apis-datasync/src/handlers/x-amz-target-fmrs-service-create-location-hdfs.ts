import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateLocationHdfsRequestSchema } from '../components'

export const xAmzTargetFmrsServiceCreateLocationHdfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.CreateLocationHdfs',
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
      'x-amz-target': v.literal('FmrsService.CreateLocationHdfs'),
    }),
  ),
  sValidator('json', CreateLocationHdfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
