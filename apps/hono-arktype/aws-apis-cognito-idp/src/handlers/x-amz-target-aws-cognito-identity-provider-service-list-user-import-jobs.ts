import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListUserImportJobsRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceListUserImportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs',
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.ListUserImportJobs'",
    }),
  ),
  sValidator('json', ListUserImportJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
