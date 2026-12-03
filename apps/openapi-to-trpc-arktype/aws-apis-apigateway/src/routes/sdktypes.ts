import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SdkTypeSchema, SdkTypesSchema } from '../components'

const t = initTRPC.create()

export const sdktypesRouter = t.router({
  getSdktypesSdktypeId: t.procedure
    .input(type({ sdktype_id: 'string' }))
    .output(SdkTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSdktypes: t.procedure
    .input(type({ 'position?': 'string', 'limit?': 'number.integer' }))
    .output(SdkTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
