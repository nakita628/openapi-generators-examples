import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventTypesListSchema } from '../components'

const t = initTRPC.create()

export const eventTypesRouter = t.router({
  getEventTypes: t.procedure.output(Schema.toStandardSchemaV1(EventTypesListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
