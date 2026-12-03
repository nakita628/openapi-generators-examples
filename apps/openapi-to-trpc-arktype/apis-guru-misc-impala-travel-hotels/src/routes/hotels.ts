import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HotelFullDetailSchema, PaginationSchema, RatePlanSchema } from '../components'

const t = initTRPC.create()

export const hotelsRouter = t.router({
  getHotels: t.procedure
    .input(
      type({
        'name?': type({}),
        'starRating?': type({}),
        'country?': type({}),
        'start?': 'string',
        'end?': 'string',
        'latitude?': 'number >= -90 & number <= 90',
        'longitude?': 'number >= -180 & number <= 180',
        'radius?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'hotelIds?': 'string[]',
        'created?': type({}),
        'updated?': type({}),
        'size?': 'number >= 1 & number <= 300',
        'offset?': 'number',
        'sortBy?': 'string',
      }),
    )
    .output(type({ 'data?': type(HotelFullDetailSchema).array(), 'pagination?': PaginationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelId: t.procedure
    .input(type({ hotelId: 'string.uuid', 'start?': 'string', 'end?': 'string' }))
    .output(HotelFullDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelIdRatePlans: t.procedure
    .input(
      type({
        hotelId: 'string.uuid',
        'updatedAt?': type({}),
        'size?': 'number >= 1 & number <= 300',
        'offset?': 'number',
        'start?': 'string',
        'end?': 'string',
        'roomId?': 'string.uuid',
      }),
    )
    .output(
      type({
        data: type(RatePlanSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        pagination: PaginationSchema,
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHotelsHotelIdRatePlansRatePlanId: t.procedure
    .input(
      type({
        hotelId: 'string.uuid',
        ratePlanId: 'number.integer',
        'updatedAt?': type({}),
        'size?': 'number >= 1 & number <= 300',
        'offset?': 'number',
        'start?': 'string',
        'end?': 'string',
        'roomTypeId?': 'string.uuid',
      }),
    )
    .output(RatePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
