import { initTRPC, TRPCError } from '@trpc/server'
import { CreateHumanTaskUiRequestSchema, CreateHumanTaskUiResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateHumanTaskUiRouter = t.router({
  postXAmzTargetSageMakerCreateHumanTaskUi: t.procedure
    .input(CreateHumanTaskUiRequestSchema)
    .output(CreateHumanTaskUiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
