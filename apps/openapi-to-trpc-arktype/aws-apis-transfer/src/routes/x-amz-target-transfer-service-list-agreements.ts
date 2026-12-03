import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAgreementsResponseSchema, ServerIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListAgreementsRouter = t.router({
  postXAmzTargetTransferServiceListAgreements: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ServerId: type(ServerIdSchema).and(
          type('unknown').describe(
            'The identifier of the server for which you want a list of agreements.',
          ),
        ),
      }),
    )
    .output(ListAgreementsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
