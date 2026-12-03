import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeDirectoryConfigsRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs',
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
      'x-amz-target': "'PhotonAdminProxyService.DescribeDirectoryConfigs'",
    }),
  ),
  sValidator('json', DescribeDirectoryConfigsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
