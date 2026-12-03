import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeyRequestSchema,
  ApiKeyResponseSchema,
  ClientCredentialTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  getAuthApiKey: t.procedure.output(ApiKeyResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthApiKey: t.procedure
    .input(ApiKeyRequestSchema)
    .output(ApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthApiKeyKey: t.procedure.input(type({ key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthToken: t.procedure.output(ClientCredentialTokenResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAuthToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
