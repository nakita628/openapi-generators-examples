import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImportErrorCollectionSchema, ImportErrorSchema } from '../components'

const t = initTRPC.create()

export const importErrorsRouter = t.router({
  getImportErrors: t.procedure
    .input(
      type({ 'limit?': 'number.integer', 'offset?': 'number.integer >= 0', 'order_by?': 'string' }),
    )
    .output(ImportErrorCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportErrorsImportErrorId: t.procedure
    .input(type({ import_error_id: 'number.integer' }))
    .output(ImportErrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
