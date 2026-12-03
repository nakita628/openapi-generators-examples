import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDetectorsRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeGetDetectorsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetDetectors',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'AWSHawksNestServiceFacade.GetDetectors'",
    }),
  ),
  sValidator('json', GetDetectorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
