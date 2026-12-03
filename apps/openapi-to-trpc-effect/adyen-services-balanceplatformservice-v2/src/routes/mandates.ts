import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListMandatesResponseSchema, MandateSchema } from '../components'

const t = initTRPC.create()

export const mandatesRouter = t.router({
  getMandates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAccountId: Schema.optionalKey(Schema.String),
          paymentInstrumentId: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMandatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMandatesMandateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mandateId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MandateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMandatesMandateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateId: Schema.String,
          paymentInstrumentId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The unique identifier of the payment instrument linked to the mandate.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMandatesMandateIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mandateId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
