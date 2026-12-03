import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateImportRequestSchema,
  CreateImportResponseSchema,
  GetImportResponseSchema,
  ListImportsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const importsRouter = t.router({
  getImports: t.procedure.output(ListImportsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postImports: t.procedure
    .input(CreateImportRequestSchema)
    .output(CreateImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportsId: t.procedure.output(GetImportResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
