import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConferenceSchema } from '../components'

const t = initTRPC.create()

export const conferencesRouter = t.router({
  getConferences: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ConferenceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
