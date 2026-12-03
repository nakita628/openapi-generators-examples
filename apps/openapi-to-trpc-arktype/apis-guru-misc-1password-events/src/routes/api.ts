import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CursorSchema,
  IntrospectionSchema,
  ItemUsageItemsSchema,
  ResetCursorSchema,
  SignInAttemptItemsSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAuthIntrospect: t.procedure.output(IntrospectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Itemusages: t.procedure
    .input(type(CursorSchema).or(ResetCursorSchema))
    .output(ItemUsageItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Signinattempts: t.procedure
    .input(type(CursorSchema).or(ResetCursorSchema))
    .output(SignInAttemptItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
