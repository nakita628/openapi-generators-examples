import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BtPlanListItemSchema, BtPlansSchema } from '../components'

const t = initTRPC.create()

export const btRouter = t.router({
  getBtPlanToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String, lang: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BtPlanListItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBtPlans: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(BtPlansSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBtTokenAssign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(Schema.String),
          profileToken: Schema.String.annotate({ description: 'The ITV profile token' }),
          token: Schema.String.annotate({ description: 'The validated userToken.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBtTokenValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
