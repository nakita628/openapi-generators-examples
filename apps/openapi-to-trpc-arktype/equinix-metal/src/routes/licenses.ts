import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LicenseSchema } from '../components'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicensesId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLicensesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'description?': 'string',
        'size?': 'number',
      }),
    )
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicensesId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
