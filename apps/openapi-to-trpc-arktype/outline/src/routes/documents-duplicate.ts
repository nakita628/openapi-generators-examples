import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsDuplicateRouter = t.router({
  postDocumentsDuplicate: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('New title for the duplicated document'),
        'recursive?': type('boolean').describe('Whether child documents should also be duplicated'),
        'publish?': type('boolean').describe('Whether the new document should be published'),
        'collectionId?': type('string.uuid').describe(
          'Identifier for the collection the document should be copied to',
        ),
        'parentDocumentId?': type('string.uuid').describe(
          'Identifier for the parent document the document should be copied to',
        ),
      }),
    )
    .output(
      type({
        'data?': type({ 'documents?': type(DocumentSchema).array() }),
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
