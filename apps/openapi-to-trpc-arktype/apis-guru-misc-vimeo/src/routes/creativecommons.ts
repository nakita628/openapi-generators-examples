import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreativeCommonsSchema } from '../components'

const t = initTRPC.create()

export const creativecommonsRouter = t.router({
  getCreativecommons: t.procedure.output(type(CreativeCommonsSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
