import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthenticationResultRequestSchema,
  AuthenticationResultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const getAuthenticationResultRouter = t.router({
  postGetAuthenticationResult: t.procedure
    .input(Schema.toStandardSchemaV1(AuthenticationResultRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthenticationResultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
