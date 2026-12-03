import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const meteringHandler = new Hono()
  .get('/metering/reading', sValidator('query', type({ 'account?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/metering/reading',
    sValidator(
      'json',
      type({
        '1.8.0?': type('number.integer').describe('Meter Reading (prefered in Wh)'),
        'account?': type('string').describe(
          'Stromkonto account (address) associated with this metering.',
        ),
        'energy?': type('number.integer').describe('Alias for 1.8.0'),
        'secret?': type('string').describe(
          'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
        ),
        'value?': type('number.integer').describe('Alias for 1.8.0'),
        'zip?': type('string').describe('Zipcode (Postleitzahl) of metered location'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
