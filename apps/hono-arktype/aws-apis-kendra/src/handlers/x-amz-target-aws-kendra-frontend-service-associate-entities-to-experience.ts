import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateEntitiesToExperienceRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceAssociateEntitiesToExperienceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience',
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
        'x-amz-target': "'AWSKendraFrontendService.AssociateEntitiesToExperience'",
      }),
    ),
    sValidator('json', AssociateEntitiesToExperienceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
