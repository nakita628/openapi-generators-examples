import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContentContentItemPublicContractSchema,
  ContentModelsContentTypeDescriptionSchema,
  ContentNewsArticleRssResponseSchema,
  SearchResultOfContentItemPublicContractSchema,
} from '../components'

const t = initTRPC.create()

export const ContentRouter = t.router({
  getContentGetContentTypeType: t.procedure
    .input(type({ type: 'string' }))
    .output(
      type({
        'Response?': ContentModelsContentTypeDescriptionSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentGetContentByIdIdLocale: t.procedure
    .input(
      type({
        'head?': 'boolean',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        locale: 'string',
      }),
    )
    .output(
      type({
        'Response?': ContentContentItemPublicContractSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentGetContentByTagAndTypeTagTypeLocale: t.procedure
    .input(type({ 'head?': 'boolean', locale: 'string', tag: 'string', type: 'string' }))
    .output(
      type({
        'Response?': ContentContentItemPublicContractSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchLocale: t.procedure
    .input(
      type({
        'ctype?': 'string',
        'currentpage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'head?': 'boolean',
        locale: 'string',
        'searchtext?': 'string',
        'source?': 'string',
        'tag?': 'string',
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfContentItemPublicContractSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchContentByTagAndTypeTagTypeLocale: t.procedure
    .input(
      type({
        'currentpage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'head?': 'boolean',
        'itemsperpage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        locale: 'string',
        tag: 'string',
        type: 'string',
      }),
    )
    .output(
      type({
        'Response?': SearchResultOfContentItemPublicContractSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchHelpArticlesSearchtextSize: t.procedure
    .input(type({ searchtext: 'string', size: 'string' }))
    .output(
      type({
        'Response?': type({}),
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentRssNewsArticlesPageToken: t.procedure
    .input(type({ 'categoryfilter?': 'string', 'includebody?': 'boolean', pageToken: 'string' }))
    .output(
      type({
        'Response?': ContentNewsArticleRssResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
