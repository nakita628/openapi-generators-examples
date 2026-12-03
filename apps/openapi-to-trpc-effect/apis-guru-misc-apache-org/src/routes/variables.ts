import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { VariableCollectionSchema, VariableSchema } from '../components'

const t = initTRPC.create()

export const variablesRouter = t.router({
  getVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VariableCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariables: t.procedure
    .input(Schema.toStandardSchemaV1(VariableSchema))
    .output(Schema.toStandardSchemaV1(VariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariablesVariableKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ variable_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(VariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVariablesVariableKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ variable_key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVariablesVariableKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variable_key: Schema.String,
          update_mask: Schema.optionalKey(Schema.Array(Schema.String)),
          body: VariableSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
