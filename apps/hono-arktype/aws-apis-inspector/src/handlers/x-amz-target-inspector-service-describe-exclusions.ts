import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeExclusionsRequestSchema } from '../components'

export const xAmzTargetInspectorServiceDescribeExclusionsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeExclusions',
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
      'x-amz-target': "'InspectorService.DescribeExclusions'",
    }),
  ),
  sValidator('json', DescribeExclusionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
