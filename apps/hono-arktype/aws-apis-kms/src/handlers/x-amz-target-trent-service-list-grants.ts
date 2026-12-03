import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListGrantsRequestSchema } from '../components'

export const xAmzTargetTrentServiceListGrantsHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ListGrants',
  sValidator('query', type({ 'Limit?': 'string', 'Marker?': 'string' })),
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
      'x-amz-target': "'TrentService.ListGrants'",
    }),
  ),
  sValidator('json', ListGrantsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
