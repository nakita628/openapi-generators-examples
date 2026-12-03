import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateEnvironmentEC2RequestSchema } from '../components'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceCreateEnvironmentEc2Handler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2',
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
        'x-amz-target': "'AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2'",
      }),
    ),
    sValidator('json', CreateEnvironmentEC2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
