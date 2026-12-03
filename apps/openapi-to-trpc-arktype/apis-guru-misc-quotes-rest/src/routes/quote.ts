import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { QuoteResponseSchema } from '../components'

const t = initTRPC.create()

export const quoteRouter = t.router({
  getQuote: t.procedure
    .input(type({ 'id?': 'string' }))
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuote: t.procedure
    .input(type({ quote: 'string', 'author?': 'string', 'tags?': 'string', 'language?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuote: t.procedure
    .input(type({ quote: 'string', 'author?': 'string', 'tags?': 'string', 'language?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuote: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchQuote: t.procedure
    .input(
      type({
        id: 'string',
        'quote?': 'string',
        'author?': 'string',
        'language?': 'string',
        'tags?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteAuthorsPopular: t.procedure
    .input(
      type({
        'language?': 'string',
        'detailed?': 'boolean',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteAuthorsSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'language?': 'string',
        'detailed?': 'boolean',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteCategoriesPopular: t.procedure
    .input(
      type({
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteCategoriesSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuoteDislike: t.procedure.input(type({ quote_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteDislike: t.procedure.input(type({ quote_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteDislike: t.procedure.input(type({ quote_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteImage: t.procedure.input(type({ id: 'string', 'binary?': 'boolean' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putQuoteImage: t.procedure
    .input(
      type({
        quote_id: 'string',
        'bgimage_id?': 'string',
        'bg_color?': 'string',
        'font_id?': 'string',
        'text_color?': 'string',
        'text_size?': 'string',
        'halign?': 'string',
        'valign?': 'string',
        'width?': 'number.integer',
        'height?': 'number.integer',
        'branding?': 'boolean',
        'include_transparent_layer?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuoteImage: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteImageBackground: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteImageBackground: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteImageBackgroundList: t.procedure.input(type({ 'start?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteImageBackgroundSearch: t.procedure.input(type({ 'query?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteImageBackgroundTagsAdd: t.procedure
    .input(type({ id: 'string', tags: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageBackgroundTagsRemove: t.procedure
    .input(type({ id: 'string', tags: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageFont: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteImageFont: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteImageFontList: t.procedure.input(type({ 'start?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteImageFontSearch: t.procedure.input(type({ 'query?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteImageFontTagsAdd: t.procedure
    .input(type({ id: 'string', tags: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageFontTagsRemove: t.procedure
    .input(type({ id: 'string', tags: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageSearch: t.procedure
    .input(type({ 'category?': 'string', 'author?': 'string', 'private?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuoteLike: t.procedure.input(type({ quote_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteLike: t.procedure.input(type({ quote_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteLike: t.procedure.input(type({ quote_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteList: t.procedure
    .input(
      type({
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteRandom: t.procedure
    .input(type({ 'language?': 'string', 'limit?': 'number.integer' }))
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteSearch: t.procedure
    .input(
      type({
        'category?': 'string',
        'author?': 'string',
        'minlength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxlength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'private?': 'boolean',
        'language?': 'string',
        'limit?': 'number.integer',
        'sfw?': 'boolean',
      }),
    )
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteTagsAdd: t.procedure.input(type({ id: 'string', tags: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteTagsRemove: t.procedure.input(type({ id: 'string', tags: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
