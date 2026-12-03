import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollaborationAllowlistExemptTargetSchema,
  CollaborationAllowlistExemptTargetsSchema,
} from '../components'

const t = initTRPC.create()

export const collaborationWhitelistExemptTargetsRouter = t.router({
  getCollaborationWhitelistExemptTargets: t.procedure
    .input(
      type({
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
    .output(CollaborationAllowlistExemptTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollaborationWhitelistExemptTargets: t.procedure
    .input(
      type({
        user: type({ id: type('string').describe('The ID of the user to exempt.') }).describe(
          'The user to exempt.',
        ),
      }),
    )
    .output(CollaborationAllowlistExemptTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId: t.procedure
    .input(type({ collaboration_whitelist_exempt_target_id: 'string' }))
    .output(CollaborationAllowlistExemptTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId: t.procedure
    .input(type({ collaboration_whitelist_exempt_target_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
