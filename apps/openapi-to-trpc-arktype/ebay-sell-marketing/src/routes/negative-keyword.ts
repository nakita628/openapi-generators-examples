import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateNegativeKeywordRequestSchema,
  NegativeKeywordPagedCollectionResponseSchema,
  NegativeKeywordSchema,
} from '../components'

const t = initTRPC.create()

export const negativeKeywordRouter = t.router({
  getNegativeKeyword: t.procedure
    .input(
      type({
        'ad_group_ids?': 'string',
        'campaign_ids?': 'string',
        'limit?': 'string',
        'negative_keyword_status?': 'string',
        'offset?': 'string',
      }),
    )
    .output(NegativeKeywordPagedCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNegativeKeyword: t.procedure
    .input(
      CreateNegativeKeywordRequestSchema.describe(
        'A type that defines the fields for the request to create a negative keyword.',
      ),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNegativeKeywordNegativeKeywordId: t.procedure
    .input(type({ negative_keyword_id: 'string' }))
    .output(NegativeKeywordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNegativeKeywordNegativeKeywordId: t.procedure
    .input(
      type({
        negative_keyword_id: 'string',
        'negativeKeywordStatus?': type('string').describe(
          "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
