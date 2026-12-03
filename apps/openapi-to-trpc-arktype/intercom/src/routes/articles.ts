import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArticleListSchema,
  ArticleSchema,
  ArticleSearchResponseSchema,
  ArticleTranslatedContentSchema,
  ArticleVersionListSchema,
  ArticleVersionSchema,
  CreateArticleRequestSchema,
  DeletedArticleObjectSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const articlesRouter = t.router({
  getArticles: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer <= 250' }))
    .output(ArticleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArticles: t.procedure
    .input(CreateArticleRequestSchema)
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesArticleId: t.procedure
    .input(type({ article_id: 'number.integer' }))
    .output(ArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArticlesArticleId: t.procedure
    .input(
      type({
        article_id: 'number.integer',
        'title?': type('string').describe(
          "The title of the article. For multilingual articles, this will be the title of the default language's content.",
        ),
        'description?': type('string').describe(
          "The description of the article. For multilingual articles, this will be the description of the default language's content.",
        ),
        'body?': type('string').describe(
          "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
        ),
        'body_markdown?': type('string').describe(
          "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
        ),
        'author_id?': type('number.integer').describe(
          "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
        ),
        'state?': type("'published' | 'draft'").describe(
          "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
        ),
        'parent_id?': type('string | null').describe(
          "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
        ),
        'parent_ids?': type('number.integer[]').describe(
          'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
        ),
        'translated_content?': ArticleTranslatedContentSchema,
        'folder_id?': type('number.integer | null').describe(
          'The ID of the folder to place this article in, or null to remove it from its folder.',
        ),
        'audience_ids?': type('number.integer[] | null').describe(
          'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
        ),
        'ai_chatbot_availability?': type('boolean').describe(
          "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
        ),
        'ai_copilot_availability?': type('boolean').describe(
          "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
        ),
        'ai_sales_agent_availability?': type('boolean').describe(
          "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
        ),
        'scheduled_publish_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
        'scheduled_unpublish_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArticlesArticleId: t.procedure
    .input(type({ article_id: 'number.integer' }))
    .output(DeletedArticleObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesIdDraft: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArticlesIdDraft: t.procedure
    .input(
      type({
        id: 'number.integer',
        'title?': type('string').describe(
          "The title of the article. For multilingual articles, this will be the title of the default language's content.",
        ),
        'description?': type('string').describe(
          "The description of the article. For multilingual articles, this will be the description of the default language's content.",
        ),
        'body?': type('string').describe(
          "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
        ),
        'body_markdown?': type('string').describe(
          "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
        ),
        'author_id?': type('number.integer').describe(
          "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
        ),
        'state?': type("'published' | 'draft'").describe(
          "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
        ),
        'parent_id?': type('string | null').describe(
          "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
        ),
        'parent_ids?': type('number.integer[]').describe(
          'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
        ),
        'translated_content?': ArticleTranslatedContentSchema,
        'folder_id?': type('number.integer | null').describe(
          'The ID of the folder to place this article in, or null to remove it from its folder.',
        ),
        'audience_ids?': type('number.integer[] | null').describe(
          'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
        ),
        'ai_chatbot_availability?': type('boolean').describe(
          "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
        ),
        'ai_copilot_availability?': type('boolean').describe(
          "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
        ),
        'ai_sales_agent_availability?': type('boolean').describe(
          "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
        ),
        'scheduled_publish_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
        'scheduled_unpublish_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
          ),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArticlesIdDraftPublish: t.procedure
    .input(
      type({
        id: 'number.integer',
        'locales?': type('string[]').describe(
          'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
        ),
        'author_id?': type('number.integer').describe(
          'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
        ),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArticlesArticleIdTags: t.procedure
    .input(
      type({
        article_id: 'number.integer',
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
  deleteArticlesArticleIdTagsId: t.procedure
    .input(type({ article_id: 'number.integer', id: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesArticleIdVersions: t.procedure
    .input(
      type({
        article_id: 'number.integer',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'locale?': 'string',
      }),
    )
    .output(ArticleVersionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesArticleIdVersionsId: t.procedure
    .input(type({ article_id: 'number.integer', id: 'string', 'locale?': 'string' }))
    .output(ArticleVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticlesSearch: t.procedure
    .input(
      type({
        'phrase?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'state?': "'published' | 'draft' | 'all'",
        'help_center_id?': 'number.integer',
        'highlight?': 'boolean',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(ArticleSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
