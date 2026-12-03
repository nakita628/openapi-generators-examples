import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetApiUsage200ResponseSchema } from '../components'

const t = initTRPC.create()

export const apiUsageRouter = t.router({
  getApiUsage: t.procedure
    .input(type({ 'format?': FormatEnumSchema, 'delimiter?': 'string', 'timezone?': 'string' }))
    .output(GetApiUsage200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
