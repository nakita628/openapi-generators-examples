import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchResponsePriceBookItemResponseSchema,
  BatchResponseSimplePublicObjectIdWithErrorsSchema,
  CollectionResponsePriceBookItemResponseForwardPagingSchema,
  CollectionResponsePriceBookResponseForwardPagingSchema,
  PriceBookAddProductRequestSchema,
  PriceBookCreateRequestSchema,
  PriceBookItemBatchUpdateInputSchema,
  PriceBookItemResponseSchema,
  PriceBookResponseSchema,
  PriceBookValidateResponseSchema,
  PricingUpdateRequestSchema,
  SimplePublicObjectIdSchema,
} from '../components'

const t = initTRPC.create()

export const commerceRouter = t.router({
  getCommercePriceBooks202609PriceBooks: t.procedure
    .input(
      type({
        'after?': 'string',
        'archived?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponsePriceBookResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooks: t.procedure
    .input(PriceBookCreateRequestSchema)
    .output(PriceBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePriceBooks202609PriceBooksPriceBookId: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'archived?': 'boolean',
      }),
    )
    .output(PriceBookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePriceBooks202609PriceBooksPriceBookId: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePriceBooks202609PriceBooksPriceBookId: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        customProperties: type({ '[string]': 'string' }).describe(
          'An object containing custom properties for the price book, where each key is a property name and the value is a string.',
        ),
        'description?': type('string').describe(
          'An object representing the description of the price book to be updated.',
        ),
        'name?': type('string').describe(
          'An object representing the name of the price book to be updated.',
        ),
        'supportedCurrencies?': type('string[]').describe(
          'An array of strings representing the currencies supported by the price book.',
        ),
      }),
    )
    .output(PriceBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdActivate: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PriceBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdDeactivate: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PriceBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItems: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'properties?': 'string[]',
      }),
    )
    .output(CollectionResponsePriceBookItemResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItems: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        productId: type('string').describe(
          'The unique identifier of the product to be added to the price book. It is a string and is required.',
        ),
      }),
    )
    .output(PriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchive: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        inputs: type(SimplePublicObjectIdSchema)
          .array()
          .describe(
            'An array of SimplePublicObjectId objects, each representing a unique identifier for a public object. This property is required and is used to specify the objects involved in the batch operation.',
          ),
      }),
    )
    .output(BatchResponseSimplePublicObjectIdWithErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreate: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        inputs: type(PriceBookAddProductRequestSchema)
          .array()
          .describe(
            'An array of PriceBookAddProductRequest objects, each representing a product to be added to the price book. This property is required.',
          ),
      }),
    )
    .output(BatchResponsePriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdate: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        inputs: type(PriceBookItemBatchUpdateInputSchema)
          .array()
          .describe(
            'An array of objects, each representing a price book item to be updated. Each object must conform to the PriceBookItemBatchUpdateInput schema.',
          ),
      }),
    )
    .output(BatchResponsePriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        priceBookItemId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'archived?': 'boolean',
        'properties?': 'string[]',
      }),
    )
    .output(PriceBookItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        priceBookItemId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        priceBookItemId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'archived?': 'boolean',
        'billingFrequency?': type(
          "'ANNUALLY' | 'BIWEEKLY' | 'MONTHLY' | 'PER_FIVE_YEARS' | 'PER_FOUR_YEARS' | 'PER_SIX_MONTHS' | 'PER_THREE_YEARS' | 'PER_TWO_YEARS' | 'QUARTERLY' | 'WEEKLY'",
        ).describe(
          'An object specifying the frequency at which billing occurs for the price book item.',
        ),
        'billingPeriod?': type('string').describe(
          'An object specifying the period over which billing occurs for the price book item.',
        ),
        customProperties: type({ '[string]': 'string' }).describe(
          'A map of custom property names to their values, allowing for additional customization of the price book item.',
        ),
        'pricing?': PricingUpdateRequestSchema,
        'status?': type("'active' | 'inactive'").describe(
          'An object indicating the current status of the price book item.',
        ),
      }),
    )
    .output(PriceBookItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePriceBooks202609PriceBooksPriceBookIdValidate: t.procedure
    .input(
      type({
        priceBookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PriceBookValidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
