import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InferICD10CMRequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030InferIcd10CmHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.InferICD10CM',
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
      'x-amz-target': z.literal('ComprehendMedical_20181030.InferICD10CM'),
    }),
  ),
  sValidator('json', InferICD10CMRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
