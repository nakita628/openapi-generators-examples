import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PauseServiceRequestSchema } from '../components'

export const xAmzTargetAppRunnerPauseServiceHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.PauseService',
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
      'x-amz-target': v.literal('AppRunner.PauseService'),
    }),
  ),
  sValidator('json', PauseServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
