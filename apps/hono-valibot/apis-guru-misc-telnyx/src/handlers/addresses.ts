import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AddressCreateSchema, ValidateAddressRequestSchema } from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    sValidator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[customer_reference][eq]': v.optional(v.string()),
        'filter[customer_reference][contains]': v.optional(v.string()),
        'filter[used_as_emergency]': v.optional(v.string(), 'null'),
        'filter[street_address][contains]': v.optional(v.string(), 'null'),
        'filter[address_book][eq]': v.optional(v.string(), 'null'),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'created_at',
              'first_name',
              'last_name',
              'business_name',
              'street_address',
            ]),
            'created_at',
          ),
          v.metadata({ examples: ['street_address'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/addresses', sValidator('json', AddressCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/addresses/actions/validate', sValidator('json', ValidateAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/addresses/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/addresses/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
