import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateHyperParameterTuningJobRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateHyperParameterTuningJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateHyperParameterTuningJob',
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
      'x-amz-target': "'SageMaker.CreateHyperParameterTuningJob'",
    }),
  ),
  sValidator('json', CreateHyperParameterTuningJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
