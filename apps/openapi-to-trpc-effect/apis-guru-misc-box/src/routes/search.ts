import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MetadataFilterSchema,
  SearchResultsSchema,
  SearchResultsWithSharedLinksSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          scope: Schema.Literals(['user_content', 'enterprise_content']).pipe(
            Schema.withDecodingDefault(Effect.succeed('user_content')),
          ),
          file_extensions: Schema.optionalKey(Schema.Array(Schema.String)),
          created_at_range: Schema.optionalKey(Schema.Array(Schema.String)),
          updated_at_range: Schema.optionalKey(Schema.Array(Schema.String)),
          size_range: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          owner_user_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          recent_updater_user_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          ancestor_folder_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          content_types: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['name', 'description', 'file_content', 'comments', 'tag']),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['file', 'folder', 'web_link'])),
          trash_content: Schema.Literals(['non_trashed_only', 'trashed_only']).pipe(
            Schema.withDecodingDefault(Effect.succeed('non_trashed_only')),
          ),
          mdfilters: Schema.optionalKey(
            Schema.Array(MetadataFilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  'A list of metadata templates to filter the search results by.\n\nRequired unless `query` parameter is defined.',
              }),
          ),
          sort: Schema.Literals(['modified_at', 'relevance']).pipe(
            Schema.withDecodingDefault(Effect.succeed('relevance')),
          ),
          direction: Schema.Literals(['DESC', 'ASC']).pipe(
            Schema.withDecodingDefault(Effect.succeed('DESC')),
          ),
          limit: Schema.Union([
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
              Schema.isLessThanOrEqualToBigInt(200n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30n))),
          include_recent_shared_links: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          offset: Schema.Union([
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
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([SearchResultsSchema, SearchResultsWithSharedLinksSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
