import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddressCreateSchema, ValidateAddressRequestSchema } from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    sValidator(
      'query',
      type({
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
        'filter[customer_reference][eq]?': 'string',
        'filter[customer_reference][contains]?': 'string',
        'filter[used_as_emergency]?': 'string',
        'filter[street_address][contains]?': 'string',
        'filter[address_book][eq]?': 'string',
        'sort?': "'created_at' | 'first_name' | 'last_name' | 'business_name' | 'street_address'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/addresses', sValidator('json', AddressCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/addresses/actions/validate', sValidator('json', ValidateAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/addresses/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/addresses/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
