import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListUniqueProblemsRequestSchema } from '../components'

export const xAmzTargetDeviceFarm20150623ListUniqueProblemsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListUniqueProblems',
  sValidator('query', type({ 'nextToken?': 'string' })),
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
      'x-amz-target': "'DeviceFarm_20150623.ListUniqueProblems'",
    }),
  ),
  sValidator('json', ListUniqueProblemsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
