import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OptionsFetchSettingsSchema } from '../components'

export const syncHandler = new Hono()
  .post('/sync/settings/fetch', sValidator('json', OptionsFetchSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/sync/settings/set',
    sValidator(
      'query',
      type({
        'timestamp?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Timestamp of settings change.\n\nUsed to avoid feedback loops.'),
        ),
      }),
    ),
    sValidator('json', type({ '[string]': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sync/unreads', (c) => { throw new Error('Not implemented') })
