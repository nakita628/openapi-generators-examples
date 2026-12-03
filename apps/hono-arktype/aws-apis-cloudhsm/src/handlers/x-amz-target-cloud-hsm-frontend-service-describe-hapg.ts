import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeHapgRequestSchema } from '../components'

export const xAmzTargetCloudHsmFrontendServiceDescribeHapgHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.DescribeHapg',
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
      'x-amz-target': "'CloudHsmFrontendService.DescribeHapg'",
    }),
  ),
  sValidator('json', DescribeHapgRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
