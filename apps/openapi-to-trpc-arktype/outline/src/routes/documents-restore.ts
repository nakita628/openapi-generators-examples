import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsRestoreRouter = t.router({
  postDocumentsRestore: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'collectionId?': type('string.uuid').describe(
          'Identifier for the collection to restore the document to.',
        ),
        'revisionId?': type('string.uuid').describe('Identifier for the revision to restore to.'),
      }),
    )
    .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
