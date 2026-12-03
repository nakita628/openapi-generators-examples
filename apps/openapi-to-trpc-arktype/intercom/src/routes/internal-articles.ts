import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateInternalArticleRequestSchema,
  DeletedInternalArticleObjectSchema,
  InternalArticleListSchema,
  InternalArticleSchema,
  InternalArticleSearchResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const internalArticlesRouter = t.router({
  getInternalArticles: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(InternalArticleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInternalArticles: t.procedure
    .input(CreateInternalArticleRequestSchema)
    .output(InternalArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalArticlesInternalArticleId: t.procedure
    .input(type({ internal_article_id: 'number.integer' }))
    .output(InternalArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInternalArticlesInternalArticleId: t.procedure
    .input(
      type({
        internal_article_id: 'number.integer',
        'title?': type('string').describe('The title of the article.'),
        'body?': type('string').describe(
          'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
        ),
        'body_markdown?': type('string').describe(
          'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
        ),
        'json_blocks?': type(type({}))
          .array()
          .describe(
            'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
          ),
        'locale?': type('string').describe(
          'The locale of the article. If omitted, the existing locale is kept.',
        ),
        'author_id?': type('number.integer').describe('The id of the author of the article.'),
        'owner_id?': type('number.integer').describe('The id of the author of the article.'),
        'folder_id?': type('number.integer | null').describe(
          'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
        ),
        'audience_ids?': type('number.integer[] | null').describe(
          'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
        ),
        'ai_chatbot_availability?': type('boolean').describe(
          'Whether the internal article should be available for AI Chatbot (Fin).',
        ),
        'ai_copilot_availability?': type('boolean').describe(
          'Whether the internal article should be available for AI Copilot.',
        ),
        'ai_sales_agent_availability?': type('boolean').describe(
          'Whether the internal article should be available for AI Sales Agent.',
        ),
      }),
    )
    .output(InternalArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInternalArticlesInternalArticleId: t.procedure
    .input(type({ internal_article_id: 'number.integer' }))
    .output(DeletedInternalArticleObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInternalArticlesInternalArticleIdTags: t.procedure
    .input(
      type({
        internal_article_id: 'number.integer',
        id: type('string').describe(
          'The unique identifier of the tag to apply, as given by Intercom.',
        ),
        'admin_id?': type('string | null').describe(
          'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
        ),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInternalArticlesInternalArticleIdTagsId: t.procedure
    .input(type({ internal_article_id: 'number.integer', id: 'string', 'admin_id?': 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalArticlesSearch: t.procedure
    .input(
      type({
        'folder_id?': 'number.integer',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(InternalArticleSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
