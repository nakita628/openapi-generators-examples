import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AWSRegionNameSchema, ActionOwnerSchema, ListActionTypesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListActionTypesRouter = t.router({
  postXAmzTargetCodePipeline20150709ListActionTypes: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'actionOwnerFilter?': type(ActionOwnerSchema).and(
          type('unknown').describe(
            'Filters the list of action types to those created by a specified entity.',
          ),
        ),
        'regionFilter?': type(AWSRegionNameSchema).and(
          type('unknown').describe('The Region to filter on for the list of action types.'),
        ),
      }),
    )
    .output(ListActionTypesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
