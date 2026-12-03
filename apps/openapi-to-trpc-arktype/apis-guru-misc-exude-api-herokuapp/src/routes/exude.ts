import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExudeResponseBeanSchema } from '../components'

const t = initTRPC.create()

export const exudeRouter = t.router({
  postExudeTypeData: t.procedure
    .input(type({ type: 'string' }))
    .output(ExudeResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExudeTypeFile: t.procedure
    .input(type({ type: 'string' }))
    .output(ExudeResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
