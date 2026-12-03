import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeConnectionsRequestSchema } from '../components'

export const xAmzTargetOvertureServiceDescribeConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeConnections',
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
      'x-amz-target': "'OvertureService.DescribeConnections'",
    }),
  ),
  sValidator('json', DescribeConnectionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
