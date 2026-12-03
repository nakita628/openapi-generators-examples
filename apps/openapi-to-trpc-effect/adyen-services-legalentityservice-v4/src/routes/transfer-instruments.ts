import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BankAccountInfoSchema,
  TransferInstrumentInfoSchema,
  TransferInstrumentSchema,
} from '../components'

const t = initTRPC.create()

export const transferInstrumentsRouter = t.router({
  postTransferInstruments: t.procedure
    .input(Schema.toStandardSchemaV1(TransferInstrumentInfoSchema))
    .output(Schema.toStandardSchemaV1(TransferInstrumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransferInstrumentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransferInstrumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransferInstrumentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransferInstrumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          bankAccount: BankAccountInfoSchema.annotate({
            description: "Contains information about the legal entity's bank account.",
          }),
          legalEntityId: Schema.String.annotate({
            description:
              'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
          }),
          type: Schema.Literals(['bankAccount', 'recurringDetail']).annotate({
            description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferInstrumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
