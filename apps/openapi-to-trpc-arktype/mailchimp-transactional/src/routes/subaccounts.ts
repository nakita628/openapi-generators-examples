import { initTRPC, TRPCError } from '@trpc/server'
import {
  SubaccountsAddRequestSchema,
  SubaccountsDeleteRequestSchema,
  SubaccountsInfoRequestSchema,
  SubaccountsInfoResponseSchema,
  SubaccountsListRequestSchema,
  SubaccountsListResponseSchema,
  SubaccountsPauseRequestSchema,
  SubaccountsResumeRequestSchema,
  SubaccountsSubaccountSchema,
  SubaccountsUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const subaccountsRouter = t.router({
  postSubaccountsList: t.procedure
    .input(SubaccountsListRequestSchema)
    .output(SubaccountsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsAdd: t.procedure
    .input(SubaccountsAddRequestSchema)
    .output(SubaccountsSubaccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsInfo: t.procedure
    .input(SubaccountsInfoRequestSchema)
    .output(SubaccountsInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsUpdate: t.procedure
    .input(SubaccountsUpdateRequestSchema)
    .output(SubaccountsSubaccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsDelete: t.procedure
    .input(SubaccountsDeleteRequestSchema)
    .output(SubaccountsSubaccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsPause: t.procedure
    .input(SubaccountsPauseRequestSchema)
    .output(SubaccountsSubaccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsResume: t.procedure
    .input(SubaccountsResumeRequestSchema)
    .output(SubaccountsSubaccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
