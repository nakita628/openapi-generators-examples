import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const TemplateRouter = t.router({
  getTemplateDtoDataType: t.procedure
    .input(type({ DtoDataType: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
