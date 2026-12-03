import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeExperienceRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceDescribeExperienceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DescribeExperience',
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
      'x-amz-target': "'AWSKendraFrontendService.DescribeExperience'",
    }),
  ),
  sValidator('json', DescribeExperienceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
