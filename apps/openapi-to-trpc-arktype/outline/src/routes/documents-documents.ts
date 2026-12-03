import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NavigationNodeSchema } from '../components'

const t = initTRPC.create()

export const documentsDocumentsRouter = t.router({
  postDocumentsDocuments: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
      }),
    )
    .output(type({ 'data?': NavigationNodeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
