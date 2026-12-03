import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CategoryIdSchema, ListSkillsStoreSkillsByCategoryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryRouter = t.router({
  postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategory: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        CategoryId: type(CategoryIdSchema).and(
          type('unknown').describe(
            'The category ID for which the skills are being retrieved from the skill store.',
          ),
        ),
      }),
    )
    .output(ListSkillsStoreSkillsByCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
