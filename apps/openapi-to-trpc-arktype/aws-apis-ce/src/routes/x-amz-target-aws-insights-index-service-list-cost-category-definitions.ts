import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCostCategoryDefinitionsResponseSchema, ZonedDateTimeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'EffectiveOn?': type(ZonedDateTimeSchema).and(
          type('unknown').describe('The date when the Cost Category was effective. '),
        ),
      }),
    )
    .output(ListCostCategoryDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
