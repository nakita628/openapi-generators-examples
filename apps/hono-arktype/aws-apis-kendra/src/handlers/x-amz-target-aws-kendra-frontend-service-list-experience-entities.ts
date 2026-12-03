import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListExperienceEntitiesRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceListExperienceEntitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities',
  sValidator('query', type({ 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSKendraFrontendService.ListExperienceEntities'",
    }),
  ),
  sValidator('json', ListExperienceEntitiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
