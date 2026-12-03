import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TextProductCollectionSchema,
  TextProductLocationCollectionSchema,
  TextProductSchema,
  TextProductTypeCollectionSchema,
} from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      type({
        'location?': 'string[]',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'office?': type(type('string').and(/^[A-Z]{4}$/)).array(),
        'wmoid?': type(type('string').and(/^[A-Z]{4}\d{2}$/)).array(),
        'type?': type(type('string').and(/^\w{3}$/)).array(),
        'limit?': 'number.integer >= 1 & number.integer <= 500',
      }),
    )
    .output(TextProductCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsLocations: t.procedure.output(TextProductLocationCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsTypes: t.procedure.output(TextProductTypeCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsProductId: t.procedure
    .input(type({ productId: 'string' }))
    .output(TextProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeId: t.procedure
    .input(type({ typeId: 'string' }))
    .output(TextProductCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocations: t.procedure
    .input(type({ typeId: 'string' }))
    .output(TextProductLocationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsLocationsLocationIdTypes: t.procedure
    .input(type({ locationId: 'string' }))
    .output(TextProductTypeCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocationsLocationId: t.procedure
    .input(type({ typeId: 'string', locationId: 'string' }))
    .output(TextProductCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsTypesTypeIdLocationsLocationIdLatest: t.procedure
    .input(type({ typeId: 'string', locationId: 'string' }))
    .output(TextProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
