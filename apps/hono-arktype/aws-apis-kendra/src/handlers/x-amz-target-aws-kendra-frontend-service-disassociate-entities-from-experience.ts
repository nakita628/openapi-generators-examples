import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateEntitiesFromExperienceRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceDisassociateEntitiesFromExperienceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience',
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
        'x-amz-target': "'AWSKendraFrontendService.DisassociateEntitiesFromExperience'",
      }),
    ),
    sValidator('json', DisassociateEntitiesFromExperienceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
