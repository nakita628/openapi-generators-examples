import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BuyRecommendationResponseSchema,
  KeywordSearchResponseSchema,
  ProductDetailsResponseSchema,
  SortOptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const amzRouter = t.router({
  getAmzAmazonLookupBuyRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })))
    .output(Schema.toStandardSchemaV1(BuyRecommendationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmzAmazonLookupProduct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, size: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmzAmazonSearchByKeyword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyword: Schema.String,
          domainCode: Schema.String,
          sortBy: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('relevanceblender')),
          ),
          numberOfProducts: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeywordSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmzSortOptions: t.procedure
    .output(Schema.toStandardSchemaV1(SortOptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
