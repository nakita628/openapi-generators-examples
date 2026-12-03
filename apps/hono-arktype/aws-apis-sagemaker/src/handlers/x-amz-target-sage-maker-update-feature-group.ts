import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateFeatureGroupRequestSchema } from '../components'

export const xAmzTargetSageMakerUpdateFeatureGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateFeatureGroup',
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
      'x-amz-target': "'SageMaker.UpdateFeatureGroup'",
    }),
  ),
  sValidator('json', UpdateFeatureGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
