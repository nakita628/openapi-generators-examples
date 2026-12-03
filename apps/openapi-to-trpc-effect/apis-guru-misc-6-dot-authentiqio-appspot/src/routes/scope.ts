import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const scopeRouter = t.router({
  postScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ test: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job: Schema.optionalKey(Schema.String.annotate({ description: '20-character ID' })),
          status: Schema.optionalKey(Schema.String.annotate({ description: 'waiting' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopeJob: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          field: Schema.optionalKey(Schema.String),
          sub: Schema.optionalKey(
            Schema.String.annotate({ description: 'base64safe encoded public signing key' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScopeJob: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScopeJob: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String.annotate({ description: 'confirmed' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopeJob: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String.annotate({ description: 'done' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headScopeJob: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
