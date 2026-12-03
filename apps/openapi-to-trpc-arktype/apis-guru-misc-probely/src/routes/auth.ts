import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LoginSchema, TokenBodySchema, TokenSchema, TtlSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthObtain: t.procedure
    .input(LoginSchema)
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRefresh: t.procedure
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRevoke: t.procedure
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthVerify: t.procedure
    .input(type({ 'token?': TokenBodySchema }))
    .output(type({ 'token?': TokenSchema, 'ttl?': TtlSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
