import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateEndpointWeightsAndCapacitiesInputSchema } from '../components'

export const xAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities',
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
      'x-amz-target': "'SageMaker.UpdateEndpointWeightsAndCapacities'",
    }),
  ),
  sValidator('json', UpdateEndpointWeightsAndCapacitiesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
