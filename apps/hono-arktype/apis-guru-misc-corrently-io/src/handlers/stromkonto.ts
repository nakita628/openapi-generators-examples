import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const stromkontoHandler = new Hono()
  .get('/stromkonto/balances', sValidator('query', type({ 'account?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/stromkonto/choices', sValidator('query', type({ 'account?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/stromkonto/login', sValidator('json', type({ 'email?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/stromkonto/prepareTransaction',
    sValidator(
      'json',
      type({
        'account?': type('string').describe('Stromkonto account address of sender'),
        'signature?': type('string').describe(
          'Signature per Stromkonto setting (might be simple email confirmation link)',
        ),
        'to?': type('string').describe('Stromkonto account address of reciever'),
        'value?': type('number.integer').describe(
          'Amount to transfer (in Watthours for electricity, or pcs for trees)',
        ),
        'variation?': "'gsb' | 'erzeugung' | 'eigenstrom' | 'co2' | 'baeume'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/register',
    sValidator(
      'json',
      type({
        'email?': 'string',
        'first_name?': 'string',
        'last_name?': 'string',
        'zipcode?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
