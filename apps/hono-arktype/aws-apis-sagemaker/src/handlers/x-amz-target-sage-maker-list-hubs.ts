import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListHubsRequestSchema } from '../components'

export const xAmzTargetSageMakerListHubsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListHubs',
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
      'x-amz-target': "'SageMaker.ListHubs'",
    }),
  ),
  sValidator('json', ListHubsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
