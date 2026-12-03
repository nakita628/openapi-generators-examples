import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeleteEnvironmentMembershipRequestSchema } from '../components'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership',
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
        'x-amz-target': z.literal(
          'AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership',
        ),
      }),
    ),
    sValidator('json', DeleteEnvironmentMembershipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
