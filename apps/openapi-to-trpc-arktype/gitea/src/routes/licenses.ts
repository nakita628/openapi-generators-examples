import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LicenseTemplateInfoSchema, LicensesTemplateListEntrySchema } from '../components'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicenses: t.procedure.output(type(LicensesTemplateListEntrySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLicensesName: t.procedure
    .input(type({ name: 'string' }))
    .output(LicenseTemplateInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
