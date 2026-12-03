import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ArtifactSearchResultsSchema,
  ArtifactTypeSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchArtifacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          order: Schema.optionalKey(SortOrderSchema),
          orderby: Schema.optionalKey(SortBySchema),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          properties: Schema.optionalKey(Schema.Array(Schema.String)),
          description: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          globalId: Schema.optionalKey(
            Schema.Union([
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
          ),
          contentId: Schema.optionalKey(
            Schema.Union([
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
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtifactSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchArtifacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          canonical: Schema.optionalKey(Schema.Boolean),
          artifactType: Schema.optionalKey(ArtifactTypeSchema),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          orderby: Schema.optionalKey(Schema.Literals(['name', 'createdOn'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArtifactSearchResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
