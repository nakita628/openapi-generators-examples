import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PriceBasedShippingRateSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ShippingZoneSchema,
} from '../components'

const t = initTRPC.create()

export const shippingZonesRouter = t.router({
  getShippingZones: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
        'sort?': 'string[]',
        'q?': 'string',
      }),
    )
    .output(type(ShippingZoneSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShippingZones: t.procedure
    .input(ShippingZoneSchema)
    .output(ShippingZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShippingZonesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(ShippingZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShippingZonesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'countries?': type(
          type('string')
            .and(/^[A-Z]{2}$/)
            .describe('Country ISO Alpha-2 code.'),
        )
          .array()
          .describe(
            'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
          ),
        'createdTime?': ServerTimestampSchema.describe('The shipping zone created time.'),
        'isDefault?': type('unknown').describe('Is this Shipping Zone default.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The shipping zone name.'),
        'rates?': type(
          PriceBasedShippingRateSchema.describe('Price based shipping rate instruction.'),
        )
          .array()
          .describe('Price-based shipping rate instructions.'),
        'updatedTime?': ServerTimestampSchema.describe('The shipping zone updated time.'),
      }),
    )
    .output(ShippingZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShippingZonesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
