import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StartFaceSearchRequestSchema } from '../components'

export const xAmzTargetRekognitionServiceStartFaceSearchHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.StartFaceSearch',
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
      'x-amz-target': v.literal('RekognitionService.StartFaceSearch'),
    }),
  ),
  sValidator('json', StartFaceSearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
