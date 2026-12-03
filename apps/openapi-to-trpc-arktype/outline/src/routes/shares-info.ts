import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, ShareSchema } from '../components'

const t = initTRPC.create()

export const sharesInfoRouter = t.router({
  postSharesInfo: t.procedure
    .input(
      type({
        'id?': type('string').describe(
          'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
        ),
        'documentId?': type('string.uuid').describe(
          'Unique identifier for a document. One of id or documentId must be provided.',
        ),
      }),
    )
    .output(type({ 'data?': ShareSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
