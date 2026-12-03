import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getPublicStatusRouter = t.router({
  getGetPublicStatus: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'publicStatus?': 'boolean' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetPublicStatus: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'publicStatus?': 'boolean' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
