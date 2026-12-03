import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteExperienceRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceDeleteExperienceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DeleteExperience',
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
      'x-amz-target': "'AWSKendraFrontendService.DeleteExperience'",
    }),
  ),
  sValidator('json', DeleteExperienceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
