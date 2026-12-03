import { t, type UnwrapSchema } from 'elysia'
import { PriceEstimateSchema, ProductSchema } from '../../components/schemas'

export const EstimatesModel = {
  getEstimatesPriceQuery: t.Object({
    start_latitude: t.Number({ format: 'double' }),
    start_longitude: t.Number({ format: 'double' }),
    end_latitude: t.Number({ format: 'double' }),
    end_longitude: t.Number({ format: 'double' }),
  }),
  getEstimatesPriceResponse200: t.Array(PriceEstimateSchema),
  getEstimatesTimeQuery: t.Object({
    start_latitude: t.Number({ format: 'double' }),
    start_longitude: t.Number({ format: 'double' }),
    customer_uuid: t.Optional(t.String({ format: 'uuid' })),
    product_id: t.Optional(t.String()),
  }),
  getEstimatesTimeResponse200: t.Array(ProductSchema),
} as const

export type EstimatesModel = {
  [k in keyof typeof EstimatesModel]: UnwrapSchema<(typeof EstimatesModel)[k]>
}
