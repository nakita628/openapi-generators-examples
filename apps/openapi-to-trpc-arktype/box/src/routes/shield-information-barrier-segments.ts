import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentSchema,
  ShieldInformationBarrierSegmentsSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentsRouter = t.router({
  getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(type({ shield_information_barrier_segment_id: 'string' }))
    .output(ShieldInformationBarrierSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(
      type({
        shield_information_barrier_segment_id: 'string',
        'name?': type('string')
          .and(/\S+/)
          .describe('The updated name for the shield information barrier segment.'),
        'description?': type('string | null').describe(
          'The updated description for\nthe shield information barrier segment.',
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(type({ shield_information_barrier_segment_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierSegments: t.procedure
    .input(
      type({
        shield_information_barrier_id: 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(ShieldInformationBarrierSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegments: t.procedure
    .input(
      type({
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        name: type('string').describe('Name of the shield information barrier segment.'),
        'description?': type('string').describe(
          'Description of the shield information barrier segment.',
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
