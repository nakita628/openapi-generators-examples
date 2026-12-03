import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, LangEnumSchema } from '../components'

const t = initTRPC.create()

export const schemaRouter = t.router({
  getSchema: t.procedure
    .input(type({ 'format?': FormatEnumSchema, 'lang?': LangEnumSchema }))
    .output(type({ '[string]': 'unknown' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
