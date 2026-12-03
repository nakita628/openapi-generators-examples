import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessRequestSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const accessRequestsCreateRouter = t.router({
  postAccessRequestsCreate: t.procedure
    .input(
      type({
        documentId: type('string.uuid').describe(
          'Identifier for the document to request access to.',
        ),
      }),
    )
    .output(type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
