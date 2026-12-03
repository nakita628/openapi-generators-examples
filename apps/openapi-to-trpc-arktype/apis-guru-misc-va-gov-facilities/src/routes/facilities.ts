import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GeoFacilitiesResponseSchema, GeoFacilityReadResponseSchema } from '../components'

const t = initTRPC.create()

export const facilitiesRouter = t.router({
  getFacilities: t.procedure
    .input(
      type({
        'ids?': 'string[]',
        'zip?': 'string',
        'state?': 'string',
        'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'long?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'bbox[]?': type(
          type(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          ).array(),
        ).and(type('unknown[] == 4')),
        'visn?': 'number',
        'type?': "'health' | 'cemetery' | 'benefits' | 'vet_center'",
        'services[]?': 'string[]',
        'mobile?': 'boolean',
        'page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GeoFacilitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFacilitiesAll: t.procedure.output(GeoFacilitiesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFacilitiesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GeoFacilityReadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
