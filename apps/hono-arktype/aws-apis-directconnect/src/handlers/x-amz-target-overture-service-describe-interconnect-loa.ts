import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeInterconnectLoaRequestSchema } from '../components'

export const xAmzTargetOvertureServiceDescribeInterconnectLoaHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DescribeInterconnectLoa',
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
      'x-amz-target': "'OvertureService.DescribeInterconnectLoa'",
    }),
  ),
  sValidator('json', DescribeInterconnectLoaRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
