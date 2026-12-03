import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetLabelsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetLabelsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetLabels: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'name?': type(IdentifierSchema).and(
          type('unknown').describe('The name of the label or labels to get.'),
        ),
      }),
    )
    .output(GetLabelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
