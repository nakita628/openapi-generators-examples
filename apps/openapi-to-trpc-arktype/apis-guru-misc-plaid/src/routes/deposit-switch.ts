import { initTRPC, TRPCError } from '@trpc/server'
import {
  DepositSwitchAltCreateRequestSchema,
  DepositSwitchAltCreateResponseSchema,
  DepositSwitchCreateRequestSchema,
  DepositSwitchCreateResponseSchema,
  DepositSwitchGetRequestSchema,
  DepositSwitchGetResponseSchema,
  DepositSwitchTokenCreateRequestSchema,
  DepositSwitchTokenCreateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const depositSwitchRouter = t.router({
  postDepositSwitchAltCreate: t.procedure
    .input(DepositSwitchAltCreateRequestSchema)
    .output(DepositSwitchAltCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDepositSwitchCreate: t.procedure
    .input(DepositSwitchCreateRequestSchema)
    .output(DepositSwitchCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDepositSwitchGet: t.procedure
    .input(DepositSwitchGetRequestSchema)
    .output(DepositSwitchGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDepositSwitchTokenCreate: t.procedure
    .input(DepositSwitchTokenCreateRequestSchema)
    .output(DepositSwitchTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
