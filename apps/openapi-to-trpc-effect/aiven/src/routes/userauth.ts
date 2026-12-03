import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UserAuthLoginOptionsRequestBodySchema,
  UserAuthLoginOptionsResponseSchema,
  UserAuthRequestBodySchema,
  UserAuthResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userauthRouter = t.router({
  postUserauth: t.procedure
    .input(Schema.toStandardSchemaV1(UserAuthRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserAuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserauthLoginOptions: t.procedure
    .input(Schema.toStandardSchemaV1(UserAuthLoginOptionsRequestBodySchema))
    .output(Schema.toStandardSchemaV1(UserAuthLoginOptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
