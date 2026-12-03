import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TemplateSchema } from '../components'

const t = initTRPC.create()

export const defaultTemplatesRouter = t.router({
  getDefaultTemplates: t.procedure.output(type(TemplateSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
