import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsImportRouter = t.router({
  postDocumentsImport: t.procedure
    .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
