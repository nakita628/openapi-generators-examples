import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RangeEnumSchema } from '../components'

export const dividendsHandler = new Hono().get(
  '/dividends',
  sValidator(
    'query',
    type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
      'country?': 'string',
      'range?': RangeEnumSchema,
      'start_date?': 'string',
      'end_date?': 'string',
      'adjust?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
