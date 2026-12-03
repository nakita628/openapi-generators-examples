import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  StatusQuerySchema,
  DurationIntervalSchema,
  PriceCreateSchema,
  PriceListIncludeEnumSchema,
  CatalogTypeQueryEnumSchema,
  PriceIncludeEnumSchema,
  PriceUpdateSchema,
} from '../components'

export const pricesHandler = new Hono()
  .get(
    '/prices',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(PriceListIncludeEnumSchema)),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        product_id: Type.Optional(Type.Array(Type.String())),
        status: Type.Optional(Type.Array(StatusQuerySchema, { default: ['active'] })),
        recurring: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'billing_cycle.interval': Type.Optional(DurationIntervalSchema),
        'billing_cycle.frequency': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        type: Type.Optional(CatalogTypeQueryEnumSchema),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/prices', tbValidator('json', PriceCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/prices/:price_id',
    tbValidator('param', Type.Object({ price_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Array(PriceIncludeEnumSchema)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/prices/:price_id',
    tbValidator('param', Type.Object({ price_id: Type.String() })),
    tbValidator('json', PriceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
