import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSchema, MembershipSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const userMembershipsListRouter = t.router({
  postUserMembershipsList: t.procedure
    .input(PaginationSchema)
    .output(
      type({
        'data?': type({
          'memberships?': type(MembershipSchema).array(),
          'documents?': type(DocumentSchema).array(),
        }),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
