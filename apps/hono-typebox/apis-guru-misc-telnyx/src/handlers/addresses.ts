import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AddressCreateSchema, ValidateAddressRequestSchema } from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[customer_reference][eq]': Type.Optional(Type.String()),
        'filter[customer_reference][contains]': Type.Optional(Type.String()),
        'filter[used_as_emergency]': Type.Optional(Type.String({ default: 'null' })),
        'filter[street_address][contains]': Type.Optional(Type.String({ default: 'null' })),
        'filter[address_book][eq]': Type.Optional(Type.String({ default: 'null' })),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('created_at'),
              Type.Literal('first_name'),
              Type.Literal('last_name'),
              Type.Literal('business_name'),
              Type.Literal('street_address'),
            ],
            { examples: ['street_address'], default: 'created_at' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/addresses', tbValidator('json', AddressCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/addresses/actions/validate', tbValidator('json', ValidateAddressRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/addresses/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/addresses/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
