import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListIpRoutesRequestSchema } from '../components'

export const xAmzTargetDirectoryService20150416ListIpRoutesHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ListIpRoutes',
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
      'x-amz-target': "'DirectoryService_20150416.ListIpRoutes'",
    }),
  ),
  sValidator('json', ListIpRoutesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
