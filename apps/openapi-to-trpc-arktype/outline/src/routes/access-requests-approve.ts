import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessRequestSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const accessRequestsApproveRouter = t.router({
  postAccessRequestsApprove: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the access request.'),
        'permission?': type("'read' | 'read_write' | 'admin'").describe(
          'The permission to grant the requesting user.',
        ),
      }),
    )
    .output(type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
