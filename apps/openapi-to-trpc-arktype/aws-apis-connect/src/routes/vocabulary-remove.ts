import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteVocabularyResponseSchema } from '../components'

const t = initTRPC.create()

export const vocabularyRemoveRouter = t.router({
  postVocabularyRemoveInstanceIdVocabularyId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        VocabularyId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      }),
    )
    .output(DeleteVocabularyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
