import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  ShieldInformationBarrierSegmentMembersSchema,
  UserBaseSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentMembersRouter = t.router({
  getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId: t.procedure
    .input(type({ shield_information_barrier_segment_member_id: 'string' }))
    .output(ShieldInformationBarrierSegmentMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId: t.procedure
    .input(type({ shield_information_barrier_segment_member_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierSegmentMembers: t.procedure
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
    .output(ShieldInformationBarrierSegmentMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegmentMembers: t.procedure
    .input(
      type({
        'type?': type("'shield_information_barrier_segment_member'").describe(
          'A type of the shield barrier segment member.',
        ),
        'shield_information_barrier?': ShieldInformationBarrierBaseSchema,
        shield_information_barrier_segment: type({
          'id?': type('string').describe(
            'The ID reference of the\nrequesting shield information barrier segment.',
          ),
          'type?': type("'shield_information_barrier_segment'").describe(
            'The type of the shield barrier segment for this member.',
          ),
        }).describe('The `type` and `id` of the\nrequested shield information barrier segment.'),
        user: UserBaseSchema.describe('User to which restriction will be applied.'),
      }),
    )
    .output(ShieldInformationBarrierSegmentMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
