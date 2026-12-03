import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const schemaRouter = t.router({
  getSchema: t.procedure.output(type(SchemaResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
