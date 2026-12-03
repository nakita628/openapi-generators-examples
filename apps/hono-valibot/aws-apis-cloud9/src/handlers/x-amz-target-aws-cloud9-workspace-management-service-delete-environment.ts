import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeleteEnvironmentRequestSchema } from '../components'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceDeleteEnvironmentHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWSCloud9WorkspaceManagementService.DeleteEnvironment'),
      }),
    ),
    sValidator('json', DeleteEnvironmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
