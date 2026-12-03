import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCheckoutSessionRequestSchema,
  CreateCheckoutSessionResponseSchema,
  SessionResultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCheckoutSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCheckoutSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String, sessionResult: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionResultResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
