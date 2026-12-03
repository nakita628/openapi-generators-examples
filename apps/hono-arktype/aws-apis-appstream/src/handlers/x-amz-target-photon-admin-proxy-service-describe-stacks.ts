import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeStacksRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeStacksHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeStacks',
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
      'x-amz-target': "'PhotonAdminProxyService.DescribeStacks'",
    }),
  ),
  sValidator('json', DescribeStacksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
