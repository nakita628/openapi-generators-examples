import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentRestrictionsRouter = t.router({
  getShieldInformationBarrierSegmentRestrictions: t.procedure
    .input(
      type({
        shield_information_barrier_segment_id: 'string',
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
    .output(
      type({
        'entries?': type(ShieldInformationBarrierSegmentRestrictionSchema).array(),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
          ),
        'next_marker?': type('string').describe(
          'The marker for the start of the next page of results.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegmentRestrictions: t.procedure
    .input(
      type({
        restricted_segment: type({
          'id?': type('string').describe(
            'The ID reference of the restricted\nshield information barrier segment.',
          ),
          'type?': type("'shield_information_barrier_segment'").describe(
            'The type of the restricted shield\ninformation barrier segment.',
          ),
        }).describe('The `type` and `id` of the restricted\nshield information barrier segment.'),
        'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
        shield_information_barrier_segment: type({
          'id?': type('string').describe(
            'The ID reference of the requesting\nshield information barrier segment.',
          ),
          'type?': type("'shield_information_barrier_segment'").describe(
            'The type of the shield barrier segment for this member.',
          ),
        }).describe('The `type` and `id` of the requested\nshield information barrier segment.'),
        type: type("'shield_information_barrier_segment_restriction'").describe(
          'The type of the shield barrier segment\nrestriction for this member.',
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentRestrictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId:
    t.procedure
      .input(type({ shield_information_barrier_segment_restriction_id: 'string' }))
      .output(ShieldInformationBarrierSegmentRestrictionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId:
    t.procedure
      .input(type({ shield_information_barrier_segment_restriction_id: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
