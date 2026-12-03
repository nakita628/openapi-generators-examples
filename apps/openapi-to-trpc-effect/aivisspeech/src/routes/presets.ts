import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const presetsRouter = t.router({
  getPresets: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PresetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
