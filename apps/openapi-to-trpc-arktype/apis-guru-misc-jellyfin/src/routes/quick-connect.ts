import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { QuickConnectResultSchema, QuickConnectStateSchema } from '../components'

const t = initTRPC.create()

export const QuickConnectRouter = t.router({
  postQuickConnectActivate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuickConnectAuthorize: t.procedure
    .input(type({ code: type('string').describe('Quick connect code to authorize.') }))
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectAvailable: t.procedure
    .input(type({ 'status?': QuickConnectStateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectConnect: t.procedure
    .input(
      type({
        secret: type('string').describe('Secret previously returned from the Initiate endpoint.'),
      }),
    )
    .output(QuickConnectResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectDeauthorize: t.procedure
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectInitiate: t.procedure.output(QuickConnectResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuickConnectStatus: t.procedure.output(QuickConnectStateSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
