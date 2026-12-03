import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SearchDevicesFilterSchema } from '../components'

export const devicesHandler = new Hono().post(
  '/devices',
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
    }),
  ),
  sValidator(
    'json',
    type({
      filters: type(type(SearchDevicesFilterSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The filter values to use to search for a device.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return in the response.',
      ),
      'nextToken?': type('string').describe(
        'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
