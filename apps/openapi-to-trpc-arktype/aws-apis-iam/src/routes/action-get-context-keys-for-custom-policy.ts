import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicyDocumentTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionGetContextKeysForCustomPolicyRouter = t.router({
  getActionGetContextKeysForCustomPolicy: t.procedure
    .input(
      type({
        PolicyInputList: type(PolicyDocumentTypeSchema).array(),
        Action: "'GetContextKeysForCustomPolicy'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetContextKeysForCustomPolicy: t.procedure
    .input(type({ Action: "'GetContextKeysForCustomPolicy'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
