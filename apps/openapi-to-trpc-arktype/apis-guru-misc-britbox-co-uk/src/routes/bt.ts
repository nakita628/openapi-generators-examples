import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BtPlanListItemSchema, BtPlansSchema } from '../components'

const t = initTRPC.create()

export const btRouter = t.router({
  getBtPlanToken: t.procedure
    .input(type({ token: 'string', 'lang?': 'string' }))
    .output(BtPlanListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBtPlans: t.procedure
    .input(type({ 'lang?': 'string' }))
    .output(BtPlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBtTokenAssign: t.procedure
    .input(
      type({
        'lang?': 'string',
        profileToken: type('string').describe('The ITV profile token'),
        token: type('string').describe('The validated userToken.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBtTokenValidate: t.procedure
    .input(
      type({
        id: 'string',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
