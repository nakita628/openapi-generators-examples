import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeleteImpersonationRoleRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceDeleteImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteImpersonationRole',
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
      'x-amz-target': z.literal('WorkMailService.DeleteImpersonationRole'),
    }),
  ),
  sValidator('json', DeleteImpersonationRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
