import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TemplatesFileResponseSchema, TemplatesListResponseSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure.output(TemplatesListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTemplatesIdFile: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TemplatesFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesHelm: t.procedure
    .input(type({ repo: 'string', 'chart?': 'string', 'useCache?': 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesHelmCommand: t.procedure
    .input(type({ 'repo?': 'string', chart: 'string', 'version?': 'string', command: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
