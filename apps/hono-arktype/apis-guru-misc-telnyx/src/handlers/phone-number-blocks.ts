import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema } from '../components'

export const phoneNumberBlocksHandler = new Hono()
  .get(
    '/phone_number_blocks/jobs',
    sValidator(
      'query',
      type({
        'filter[type]?': type("'delete_phone_number_block'").describe(
          'Identifies the type of the background job.',
        ),
        'filter[status]?': type("'pending' | 'in_progress' | 'completed' | 'failed'").describe(
          'Identifies the status of the background job.',
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'sort?': "'created_at'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_number_blocks/jobs/delete_phone_number_block',
    sValidator('json', PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/phone_number_blocks/jobs/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
