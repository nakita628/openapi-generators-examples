import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateACardProfileParametersSchema } from '../components'

export const cardProfilesHandler = new Hono()
  .get(
    '/card_profiles',
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        'status.in?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'pending' | 'rejected' | 'active' | 'archived'").array(),
          )
          .describe(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/card_profiles', sValidator('json', CreateACardProfileParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/card_profiles/:card_profile_id',
    sValidator(
      'param',
      type({ card_profile_id: type('string').describe('The identifier of the Card Profile.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
