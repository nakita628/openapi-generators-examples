import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MembershipSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const userMembershipsUpdateRouter = t.router({
  postUserMembershipsUpdate: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the membership.'),
        index: type('string').describe(
          'The fractional index to move the document to in the sidebar.',
        ),
      }),
    )
    .output(type({ 'data?': MembershipSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
