import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const articleRouter = t.router({
  getArticleArticleId: t.procedure
    .input(type({ article_id: 'string' }))
    .output(
      type({
        'author?': 'string',
        'claps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'id?': 'string',
        'image_url?': 'string',
        'is_locked?': 'boolean',
        'is_series?': 'boolean',
        'lang?': 'string',
        'last_modified_at?': 'string',
        'publication_id?': 'string',
        'published_at?': 'string',
        'reading_time?': 'number',
        'responses_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitle?': 'string',
        'tags?': 'string[]',
        'title?': 'string',
        'topics?': 'string[]',
        'url?': 'string',
        'voters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'word_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdContent: t.procedure
    .input(type({ article_id: 'string' }))
    .output(type({ 'content?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdFans: t.procedure
    .input(type({ article_id: 'string' }))
    .output(
      type({
        'article_id?': 'string',
        'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'voters?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdMarkdown: t.procedure
    .input(type({ article_id: 'string' }))
    .output(type({ 'markdown?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdRelated: t.procedure
    .input(type({ article_id: 'string' }))
    .output(type({ 'id?': 'string', 'related_articles?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdResponses: t.procedure
    .input(type({ article_id: 'string' }))
    .output(type({ 'id?': 'string', 'responses?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
