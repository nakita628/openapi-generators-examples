import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetResourceConfigHistoryRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceGetResourceConfigHistoryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory',
  sValidator('query', type({ 'limit?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'StarlingDoveService.GetResourceConfigHistory'",
    }),
  ),
  sValidator('json', GetResourceConfigHistoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
