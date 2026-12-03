import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeUserStackAssociationsRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations',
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
        'x-amz-target': "'PhotonAdminProxyService.DescribeUserStackAssociations'",
      }),
    ),
    sValidator('json', DescribeUserStackAssociationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
