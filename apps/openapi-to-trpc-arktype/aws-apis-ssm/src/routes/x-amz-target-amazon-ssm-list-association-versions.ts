import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociationIdSchema, ListAssociationVersionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListAssociationVersionsRouter = t.router({
  postXAmzTargetAmazonSSMListAssociationVersions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AssociationId: type(AssociationIdSchema).and(
          type('unknown').describe('The association ID for which you want to view all versions.'),
        ),
      }),
    )
    .output(ListAssociationVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
