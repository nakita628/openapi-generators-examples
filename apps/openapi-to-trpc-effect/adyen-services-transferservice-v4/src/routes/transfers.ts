import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AmountSchema,
  ApproveTransfersRequestSchema,
  CancelTransfersRequestSchema,
  FindTransfersResponseSchema,
  ReturnTransferResponseSchema,
  TransferDataSchema,
  TransferInfoSchema,
  TransferSchema,
} from '../components'

const t = initTRPC.create()

export const transfersRouter = t.router({
  getTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatform: Schema.optionalKey(Schema.String),
          accountHolderId: Schema.optionalKey(Schema.String),
          balanceAccountId: Schema.optionalKey(Schema.String),
          paymentInstrumentId: Schema.optionalKey(Schema.String),
          reference: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(
            Schema.Literals([
              'bank',
              'card',
              'grants',
              'interest',
              'internal',
              'issuedCard',
              'migration',
              'platformPayment',
              'topUp',
              'upgrade',
            ]),
          ),
          createdSince: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdUntil: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FindTransfersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(TransferInfoSchema))
    .output(Schema.toStandardSchemaV1(TransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransfersApprove: t.procedure
    .input(Schema.toStandardSchemaV1(ApproveTransfersRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransfersCancel: t.procedure
    .input(Schema.toStandardSchemaV1(CancelTransfersRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransfersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransferDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransfersTransferIdReturns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transferId: Schema.String,
          amount: AmountSchema.annotate({
            description: 'Contains information about the amount to be returned.',
          }),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 80, {
                expected: 'a string of at most 80 characters',
              }),
            ).annotate({
              description:
                'Your internal reference for the return. If you don\'t provide this in the request, Adyen generates a unique reference. This reference is used in all communication with you about the instruction status.\n\nWe recommend using a unique value per instruction.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnTransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
