import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StopEntitiesDetectionV2JobRequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job',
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
      'x-amz-target': z.literal('ComprehendMedical_20181030.StopEntitiesDetectionV2Job'),
    }),
  ),
  sValidator('json', StopEntitiesDetectionV2JobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
