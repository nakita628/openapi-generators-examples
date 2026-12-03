import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthenticationSessionRequestSchema,
  AuthenticationSessionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticationSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthenticationSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
