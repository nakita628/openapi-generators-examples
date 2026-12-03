import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeConnectionsOnInterconnectRequestSchema } from '../components'

export const xAmzTargetOvertureServiceDescribeConnectionsOnInterconnectHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect',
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
      'x-amz-target': "'OvertureService.DescribeConnectionsOnInterconnect'",
    }),
  ),
  sValidator('json', DescribeConnectionsOnInterconnectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
