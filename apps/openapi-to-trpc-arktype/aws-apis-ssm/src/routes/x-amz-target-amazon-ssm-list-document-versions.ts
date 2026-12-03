import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentARNSchema, ListDocumentVersionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListDocumentVersionsRouter = t.router({
  postXAmzTargetAmazonSSMListDocumentVersions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Name: type(DocumentARNSchema).and(
          type('unknown').describe(
            'The name of the document. You can specify an Amazon Resource Name (ARN).',
          ),
        ),
      }),
    )
    .output(ListDocumentVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
