import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  options: t.procedure.output(Schema.toStandardSchemaV1(EmptySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
