import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateTaskRequestSchema } from '../components'

export const xAmzTargetFmrsServiceUpdateTaskHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateTask',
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
      'x-amz-target': v.literal('FmrsService.UpdateTask'),
    }),
  ),
  sValidator('json', UpdateTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
