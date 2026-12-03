import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserRecordSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
