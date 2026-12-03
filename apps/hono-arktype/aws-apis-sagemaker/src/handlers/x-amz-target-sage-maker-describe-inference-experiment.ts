import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeInferenceExperimentRequestSchema } from '../components'

export const xAmzTargetSageMakerDescribeInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeInferenceExperiment',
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
      'x-amz-target': "'SageMaker.DescribeInferenceExperiment'",
    }),
  ),
  sValidator('json', DescribeInferenceExperimentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
