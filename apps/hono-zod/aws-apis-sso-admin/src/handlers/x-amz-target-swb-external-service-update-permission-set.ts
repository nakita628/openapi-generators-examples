import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdatePermissionSetRequestSchema } from '../components'

export const xAmzTargetSwbExternalServiceUpdatePermissionSetHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.UpdatePermissionSet',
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
      'x-amz-target': z.literal('SWBExternalService.UpdatePermissionSet'),
    }),
  ),
  sValidator('json', UpdatePermissionSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
