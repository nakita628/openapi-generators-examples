import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterAccountRequestBodySchema,
  RequestCodeRequestBodySchema,
  RequestCodeResponseSchema,
  SetShardsRequestBodySchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  postAccount: t.procedure
    .input(RequestCodeRequestBodySchema)
    .output(RequestCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountShards: t.procedure.input(SetShardsRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountVerify: t.procedure.input(RegisterAccountRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
