import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const ContentRouter = t.router({
  getContentGetContentByIdIdLocale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          head: Schema.optionalKey(Schema.Boolean),
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          locale: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentGetContentByTagAndTypeTagTypeLocale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          head: Schema.optionalKey(Schema.Boolean),
          locale: Schema.String,
          tag: Schema.String,
          type: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentGetContentTypeType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentRssNewsArticlesPageToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryfilter: Schema.optionalKey(Schema.String),
          includebody: Schema.optionalKey(Schema.Boolean),
          pageToken: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchLocale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ctype: Schema.optionalKey(Schema.String),
          currentpage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          head: Schema.optionalKey(Schema.Boolean),
          locale: Schema.String,
          searchtext: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchContentByTagAndTypeTagTypeLocale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentpage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          head: Schema.optionalKey(Schema.Boolean),
          itemsperpage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          locale: Schema.String,
          tag: Schema.String,
          type: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchHelpArticlesSearchtextSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ searchtext: Schema.String, size: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
