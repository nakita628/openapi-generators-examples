import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSkillsStoreCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSkillsStoreCategoriesRouter = t.router({
  postXAmzTargetAlexaForBusinessListSkillsStoreCategories: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListSkillsStoreCategoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
