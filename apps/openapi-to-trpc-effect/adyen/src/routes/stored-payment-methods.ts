import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListStoredPaymentMethodsResponseSchema,
  StoredPaymentMethodRequestSchema,
  StoredPaymentMethodResourceSchema,
} from '../components'

const t = initTRPC.create()

export const storedPaymentMethodsRouter = t.router({
  getStoredPaymentMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shopperReference: Schema.optionalKey(Schema.String),
          merchantAccount: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStoredPaymentMethodsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoredPaymentMethods: t.procedure
    .input(Schema.toStandardSchemaV1(StoredPaymentMethodRequestSchema))
    .output(Schema.toStandardSchemaV1(StoredPaymentMethodResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoredPaymentMethodsStoredPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storedPaymentMethodId: Schema.String,
          shopperReference: Schema.String,
          merchantAccount: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
