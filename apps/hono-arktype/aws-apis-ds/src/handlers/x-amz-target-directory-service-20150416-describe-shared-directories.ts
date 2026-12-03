import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeSharedDirectoriesRequestSchema } from '../components'

export const xAmzTargetDirectoryService20150416DescribeSharedDirectoriesHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories',
  sValidator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'DirectoryService_20150416.DescribeSharedDirectories'",
    }),
  ),
  sValidator('json', DescribeSharedDirectoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
