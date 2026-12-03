import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateEnvironmentEC2RequestSchema } from '../components'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceCreateEnvironmentEc2Handler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2'),
      }),
    ),
    sValidator('json', CreateEnvironmentEC2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
