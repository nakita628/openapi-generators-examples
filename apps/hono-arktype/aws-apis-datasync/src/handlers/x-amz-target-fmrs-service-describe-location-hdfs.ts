import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeLocationHdfsRequestSchema } from '../components'

export const xAmzTargetFmrsServiceDescribeLocationHdfsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeLocationHdfs',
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
      'x-amz-target': "'FmrsService.DescribeLocationHdfs'",
    }),
  ),
  sValidator('json', DescribeLocationHdfsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
