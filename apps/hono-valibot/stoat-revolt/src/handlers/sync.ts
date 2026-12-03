import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OptionsFetchSettingsSchema } from '../components'

export const syncHandler = new Hono()
  .post('/sync/settings/fetch', sValidator('json', OptionsFetchSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/sync/settings/set',
    sValidator(
      'query',
      v.partial(
        v.object({
          timestamp: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
            v.description('Timestamp of settings change.\n\nUsed to avoid feedback loops.'),
          ),
        }),
      ),
    ),
    sValidator('json', v.record(v.string(), v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sync/unreads', (c) => { throw new Error('Not implemented') })
