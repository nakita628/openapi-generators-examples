import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DisableAWSServiceAccessRequestSchema } from '../components'

export const xAmzTargetAwsOrganizationsV20161128DisableAwsServiceAccessHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess',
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
      'x-amz-target': z.literal('AWSOrganizationsV20161128.DisableAWSServiceAccess'),
    }),
  ),
  sValidator('json', DisableAWSServiceAccessRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
