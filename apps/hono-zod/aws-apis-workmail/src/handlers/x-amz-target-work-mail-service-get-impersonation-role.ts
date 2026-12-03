import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetImpersonationRoleRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceGetImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetImpersonationRole',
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
      'x-amz-target': z.literal('WorkMailService.GetImpersonationRole'),
    }),
  ),
  sValidator('json', GetImpersonationRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
