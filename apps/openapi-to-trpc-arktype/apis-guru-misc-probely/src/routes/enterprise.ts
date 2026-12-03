import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LoginSchema, TokenBodySchema, TokenSchema, TtlSchema } from '../components'

const t = initTRPC.create()

export const enterpriseRouter = t.router({
  postEnterpriseAuthObtain: t.procedure
    .input(LoginSchema)
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterpriseAuthRefresh: t.procedure
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterpriseAuthRevoke: t.procedure
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterpriseAuthVerify: t.procedure
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
