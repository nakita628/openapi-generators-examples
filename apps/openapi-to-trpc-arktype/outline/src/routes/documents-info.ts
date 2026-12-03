import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsInfoRouter = t.router({
  postDocumentsInfo: t.procedure
    .input(
      type({
        'id?': type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'shareId?': type('string.uuid').describe(
          'Unique identifier for a document share, a shareId may be used in place of a document UUID',
        ),
      }),
    )
    .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
