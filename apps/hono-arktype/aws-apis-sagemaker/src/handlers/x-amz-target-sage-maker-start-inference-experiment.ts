import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartInferenceExperimentRequestSchema } from '../components'

export const xAmzTargetSageMakerStartInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartInferenceExperiment',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.StartInferenceExperiment'",
    }),
  ),
  sValidator('json', StartInferenceExperimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
