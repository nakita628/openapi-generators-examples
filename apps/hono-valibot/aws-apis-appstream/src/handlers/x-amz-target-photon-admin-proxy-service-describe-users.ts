import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeUsersRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeUsersHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsers',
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
      'x-amz-target': v.literal('PhotonAdminProxyService.DescribeUsers'),
    }),
  ),
  sValidator('json', DescribeUsersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
