import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeAppBlocksRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeAppBlocksHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks',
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
      'x-amz-target': "'PhotonAdminProxyService.DescribeAppBlocks'",
    }),
  ),
  sValidator('json', DescribeAppBlocksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
