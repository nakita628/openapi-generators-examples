import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListS3ResourcesRequestSchema } from '../components'

export const xAmzTargetMacieServiceListS3ResourcesHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.ListS3Resources',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'MacieService.ListS3Resources'",
    }),
  ),
  sValidator('json', ListS3ResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
