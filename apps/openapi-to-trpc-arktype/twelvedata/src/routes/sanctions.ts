import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSourceSanctionedEntities200ResponseSchema, SourceEnumSchema } from '../components'

const t = initTRPC.create()

export const sanctionsRouter = t.router({
  getSanctionsSource: t.procedure
    .input(type({ source: SourceEnumSchema }))
    .output(GetSourceSanctionedEntities200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
