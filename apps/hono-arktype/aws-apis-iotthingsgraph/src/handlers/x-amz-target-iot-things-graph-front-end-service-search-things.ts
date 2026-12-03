import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SearchThingsRequestSchema } from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceSearchThingsHandler = new Hono().post(
  '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings',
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
      'x-amz-target': "'IotThingsGraphFrontEndService.SearchThings'",
    }),
  ),
  sValidator('json', SearchThingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
