import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const stromkontoHandler = new Hono()
  .get(
    '/stromkonto/balances',
    sValidator('query', v.partial(v.object({ account: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stromkonto/choices',
    sValidator('query', v.partial(v.object({ account: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/login',
    sValidator('json', v.partial(v.object({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/prepareTransaction',
    sValidator(
      'json',
      v.partial(
        v.object({
          account: v.pipe(v.string(), v.description('Stromkonto account address of sender')),
          signature: v.pipe(
            v.string(),
            v.description(
              'Signature per Stromkonto setting (might be simple email confirmation link)',
            ),
          ),
          to: v.pipe(v.string(), v.description('Stromkonto account address of reciever')),
          value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Amount to transfer (in Watthours for electricity, or pcs for trees)'),
          ),
          variation: v.picklist(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stromkonto/register',
    sValidator(
      'json',
      v.partial(
        v.object({
          email: v.string(),
          first_name: v.string(),
          last_name: v.string(),
          zipcode: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
