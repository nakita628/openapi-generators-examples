import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionSchema, DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsMoveRouter = t.router({
  postDocumentsMove: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'collectionId?': 'string.uuid',
        'parentDocumentId?': 'string.uuid',
        'index?': type('number').describe('The position index in the collection structure'),
      }),
    )
    .output(
      type({
        'data?': type({
          'documents?': type(DocumentSchema).array(),
          'collections?': type(CollectionSchema).array(),
        }),
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
