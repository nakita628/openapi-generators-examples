import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateExperienceRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceCreateExperienceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.CreateExperience',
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
      'x-amz-target': "'AWSKendraFrontendService.CreateExperience'",
    }),
  ),
  sValidator('json', CreateExperienceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
