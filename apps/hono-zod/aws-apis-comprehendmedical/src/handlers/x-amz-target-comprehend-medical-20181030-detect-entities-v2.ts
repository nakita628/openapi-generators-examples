import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DetectEntitiesV2RequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030DetectEntitiesV2Handler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2',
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
      'x-amz-target': z.literal('ComprehendMedical_20181030.DetectEntitiesV2'),
    }),
  ),
  sValidator('json', DetectEntitiesV2RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
