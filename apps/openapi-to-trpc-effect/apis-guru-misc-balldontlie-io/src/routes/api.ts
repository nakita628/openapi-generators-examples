import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Games: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'seasons[]': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2018'] })),
          'team_ids[]': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Games32881: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Players: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['lebron'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Players237: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Stats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'season[]': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2018'] })),
          'player_ids[]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['237'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Teams: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Teams1: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
