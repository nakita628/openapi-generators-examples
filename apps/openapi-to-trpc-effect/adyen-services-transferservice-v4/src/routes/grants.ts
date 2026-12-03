import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CapitalGrantInfoSchema, CapitalGrantSchema, CapitalGrantsSchema } from '../components'

const t = initTRPC.create()

export const grantsRouter = t.router({
  getGrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ counterpartyAccountHolderId: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CapitalGrantsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGrants: t.procedure
    .input(Schema.toStandardSchemaV1(CapitalGrantInfoSchema))
    .output(Schema.toStandardSchemaV1(CapitalGrantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CapitalGrantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
