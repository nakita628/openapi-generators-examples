import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ToolClassSchema } from '../components'

const t = initTRPC.create()

export const toolClassesRouter = t.router({
  getToolClasses: t.procedure.output(type(ToolClassSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
