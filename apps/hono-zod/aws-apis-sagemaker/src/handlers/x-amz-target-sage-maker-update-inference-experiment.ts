import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateInferenceExperimentRequestSchema } from '../components'

export const xAmzTargetSageMakerUpdateInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateInferenceExperiment',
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
      'x-amz-target': z.literal('SageMaker.UpdateInferenceExperiment'),
    }),
  ),
  sValidator('json', UpdateInferenceExperimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
