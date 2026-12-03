import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AddressCreateSchema, ValidateAddressRequestSchema } from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[customer_reference][eq]': z.string().exactOptional(),
        'filter[customer_reference][contains]': z.string().exactOptional(),
        'filter[used_as_emergency]': z.string().default('null').exactOptional(),
        'filter[street_address][contains]': z.string().default('null').exactOptional(),
        'filter[address_book][eq]': z.string().default('null').exactOptional(),
        sort: z
          .enum(['created_at', 'first_name', 'last_name', 'business_name', 'street_address'])
          .default('created_at')
          .meta({ examples: ['street_address'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/addresses', sValidator('json', AddressCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/addresses/actions/validate', sValidator('json', ValidateAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/addresses/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/addresses/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
