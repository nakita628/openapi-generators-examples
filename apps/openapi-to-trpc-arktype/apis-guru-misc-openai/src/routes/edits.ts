import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEditRequestSchema, CreateEditResponseSchema } from '../components'

const t = initTRPC.create()

export const editsRouter = t.router({
  postEdits: t.procedure
    .input(CreateEditRequestSchema)
    .output(CreateEditResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
