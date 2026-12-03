import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateLocateRequestSchema,
  ListLocateQuotesResponseSchema,
  ListLocatesResponseSchema,
  LocateSchema,
  LocateStatusSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Locates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_token: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg',
              ],
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          status: Schema.optionalKey(LocateStatusSchema),
          symbol: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLocatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Locates: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocateRequestSchema))
    .output(Schema.toStandardSchemaV1(LocateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocatesLocateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ locate_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(LocateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocatesQuotes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListLocateQuotesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
