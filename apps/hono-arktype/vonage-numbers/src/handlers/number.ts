import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CountrySchema, NumberDetailsSchema, NumberDetailsUpdateSchema } from '../components'

export const numberHandler = new Hono()
  .post('/number/buy', sValidator('form', NumberDetailsSchema), (c) => { throw new Error('Not implemented') })
  .post('/number/cancel', sValidator('form', NumberDetailsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number/search',
    sValidator(
      'query',
      type({
        country: CountrySchema,
        'type?': "'landline' | 'mobile-lvn' | 'landline-toll-free'",
        'pattern?': 'string',
        'search_pattern?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2'),
        'features?':
          "'SMS' | 'VOICE' | 'SMS,VOICE' | 'MMS' | 'SMS,MMS' | 'VOICE,MMS' | 'SMS,MMS,VOICE'",
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/number/update', sValidator('form', NumberDetailsUpdateSchema), (c) => { throw new Error('Not implemented') })
