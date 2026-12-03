import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SearchDevicesFilterSchema } from '../components'

export const devicesHandler = new Hono().post(
  '/devices',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      filters: v.pipe(
        v.pipe(v.array(SearchDevicesFilterSchema), v.minLength(0), v.maxLength(10)),
        v.description('The filter values to use to search for a device.'),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('The maximum number of results to return in the response.'),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
