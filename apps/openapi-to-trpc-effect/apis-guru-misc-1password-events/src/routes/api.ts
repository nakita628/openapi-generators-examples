import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CursorSchema,
  IntrospectionSchema,
  ItemUsageItemsSchema,
  ResetCursorSchema,
  SignInAttemptItemsSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAuthIntrospect: t.procedure
    .output(Schema.toStandardSchemaV1(IntrospectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Itemusages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Union([CursorSchema, ResetCursorSchema])))
    .output(Schema.toStandardSchemaV1(ItemUsageItemsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Signinattempts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Union([CursorSchema, ResetCursorSchema])))
    .output(Schema.toStandardSchemaV1(SignInAttemptItemsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
