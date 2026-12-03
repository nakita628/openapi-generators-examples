import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserInfoSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure.output(Schema.toStandardSchemaV1(UserInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
