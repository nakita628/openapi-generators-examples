import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LabelTemplateSchema } from '../components'

const t = initTRPC.create()

export const labelRouter = t.router({
  getLabelTemplates: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLabelTemplatesName: t.procedure
    .input(type({ name: 'string' }))
    .output(type(LabelTemplateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
