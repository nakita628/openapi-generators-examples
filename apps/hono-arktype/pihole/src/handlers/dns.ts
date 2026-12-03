import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dnsHandler = new Hono()
  .get('/dns/blocking', (c) => { throw new Error('Not implemented') })
  .post(
    '/dns/blocking',
    sValidator(
      'json',
      type(type({ 'blocking?': type('boolean').describe('Blocking status') })).and(
        type({
          'timer?': type('number | null').describe(
            'Remaining seconds until blocking mode is automatically changed',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
