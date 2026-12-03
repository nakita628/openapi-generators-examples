import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessRequestSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const accessRequestsInfoRouter = t.router({
  postAccessRequestsInfo: t.procedure
    .input(
      type({
        'id?': type('string.uuid').describe('Unique identifier for the access request.'),
        'documentId?': type('string.uuid').describe(
          'Identifier for the document to find a pending request for the current user.',
        ),
      }),
    )
    .output(type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
