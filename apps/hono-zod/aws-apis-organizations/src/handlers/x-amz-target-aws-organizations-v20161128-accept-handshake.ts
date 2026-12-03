import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AcceptHandshakeRequestSchema } from '../components'

export const xAmzTargetAwsOrganizationsV20161128AcceptHandshakeHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake',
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
      'x-amz-target': z.literal('AWSOrganizationsV20161128.AcceptHandshake'),
    }),
  ),
  sValidator('json', AcceptHandshakeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
