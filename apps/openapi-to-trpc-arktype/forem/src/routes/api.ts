import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgentSessionIndexSchema,
  AgentSessionShowSchema,
  ArticleIndexSchema,
  ArticleSchema,
  BadgeAchievementSchema,
  BadgeSchema,
  BillboardCampaignSchema,
  BillboardSchema,
  CommentSchema,
  ConceptSchema,
  EventInputSchema,
  EventMembershipSchema,
  EventMembershipsResponseSchema,
  EventSchema,
  ExtendedTagSchema,
  ExtendedUserSchema,
  FollowedTagSchema,
  ImageUrlSchema,
  OrganizationSchema,
  PageSchema,
  PodcastEpisodeIndexSchema,
  PollTextResponseSchema,
  PollVoteSchema,
  RecommendedArticlesListSchema,
  RequestRedirectSchema,
  SegmentSchema,
  SubforemSchema,
  SurveyInputSchema,
  SurveySchema,
  SurveyWithPollsSchema,
  TagSchema,
  TrendSchema,
  UserInviteParamSchema,
  UserSchema,
  VideoArticleSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAgentSessions: t.procedure.output(type(AgentSessionIndexSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAgentSessions: t.procedure
    .input(
      type({
        'title?': type('string').describe('Title for the session (auto-generated if omitted)'),
        curated_data: type('string').describe(
          'JSON string of curated session data with messages array and metadata.',
        ),
        's3_key?': type('string').describe('S3 object key from presign endpoint (optional).'),
        'tool_name?': type(
          "'antigravity_cli' | 'claude_code' | 'codex' | 'gemini_cli' | 'github_copilot' | 'opencode' | 'pi'",
        ).describe('Tool that produced the session (e.g. claude_code, codex).'),
      }),
    )
    .output(AgentSessionIndexSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAgentSessionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AgentSessionShowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAgentSessionsPresign: t.procedure
    .input(
      type({
        content_length: type('number.integer >= 1 & number.integer <= 10485760').describe(
          'Exact size of the raw transcript in bytes.',
        ),
      }),
    )
    .output(
      type({
        s3_key: 'string',
        presigned_url: 'string',
        headers: type({
          'Content-Type': 'string',
          'Content-Length': 'string',
          'x-amz-acl': 'string',
        }).describe(
          'Headers to send with the PUT to presigned_url. Each is part of the signature.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAgentSessionsIdRawUrl: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ raw_url: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsTotals: t.procedure
    .input(type({ 'article_id?': 'number.integer', 'organization_id?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsHistorical: t.procedure
    .input(
      type({
        start: 'string',
        'end?': 'string',
        'article_id?': 'number.integer',
        'organization_id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsPastDay: t.procedure
    .input(type({ 'article_id?': 'number.integer', 'organization_id?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsReferrers: t.procedure
    .input(
      type({
        'start?': 'string',
        'end?': 'string',
        'article_id?': 'number.integer',
        'organization_id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsTopContributors: t.procedure
    .input(
      type({
        'start?': 'string',
        'end?': 'string',
        'article_id?': 'number.integer',
        'organization_id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsFollowerEngagement: t.procedure
    .input(type({ 'start?': 'string', 'end?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsDashboard: t.procedure
    .input(
      type({
        'start?': 'string',
        'end?': 'string',
        'article_id?': 'number.integer',
        'organization_id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAnalyticsHeatmap: t.procedure.input(type({ 'end?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticles: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'tag?': 'string',
        'tags?': 'string',
        'tags_exclude?': 'string',
        'username?': 'string',
        'state?': "'fresh' | 'rising' | 'all'",
        'top?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 730',
        'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticles: t.procedure.input(ArticleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiArticlesSearch: t.procedure
    .input(
      type({
        'q?': 'string',
        'top?': 'number.integer >= 1 & number.integer <= 730',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesLatest: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'article?': type({
          'title?': 'string',
          'body_markdown?': 'string',
          'published?': 'boolean',
          'series?': 'string | null',
          'main_image?': 'string | null',
          'canonical_url?': 'string | null',
          'description?': 'string',
          'tags?': type('string[]').describe('Up to 4 tags, as an array of strings'),
          'organization_id?': 'number.integer | null',
          'ai_disclosure_level?': type(
            "'not_disclosed' | 'no_ai' | 'some_ai' | 'fully_autonomous'",
          ).describe('Level of AI tooling usage disclosure'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesUsernameSlug: t.procedure
    .input(type({ username: 'string', slug: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMe: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMePublished: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeUnpublished: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesMeAll: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiArticlesIdUnpublish: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'note?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiArticlesSemanticSearch: t.procedure
    .input(
      type({
        q: 'string',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
        'threshold?': 'number',
      }),
    )
    .output(
      type(
        type({
          'id?': 'number.integer',
          'title?': 'string',
          'description?': 'string | null',
          'cover_image?': 'string | null',
          'slug?': 'string',
          'path?': 'string',
          'url?': 'string',
          'comments_count?': 'number.integer',
          'public_reactions_count?': 'number.integer',
          'published_at?': 'string',
          'distance?': 'number',
          'similarity?': 'number',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiArticlesPreview: t.procedure
    .input(ArticleSchema)
    .output(
      type({
        'processed_html?': 'string',
        'body_html?': 'string',
        'title?': 'string | null',
        'description?': 'string | null',
        'tags?': 'string[] | null',
        'cover_image?': 'string | null',
        'reading_time_minutes?': 'number.integer',
        'ai_disclosure_level?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSegments: t.procedure
    .input(
      type({
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(SegmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSegments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSegmentsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSegmentsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSegmentsIdUsers: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSegmentsIdAddUsers: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'user_ids?': type('number.integer[]').and(type('unknown[] <= 10000')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSegmentsIdRemoveUsers: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'user_ids?': type('number.integer[]').and(type('unknown[] <= 10000')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgeAchievements: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(type(BadgeAchievementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBadgeAchievements: t.procedure
    .input(
      type({
        'badge_achievement?': type({
          user_id: 'number.integer',
          badge_id: 'number.integer',
          'rewarding_context_message_markdown?': 'string',
          'include_default_description?': 'boolean',
          'metadata?': type({}),
        }),
      }),
    )
    .output(BadgeAchievementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgeAchievementsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(BadgeAchievementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBadgeAchievementsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiBadges: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(type(BadgeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBadges: t.procedure
    .input(
      type({
        'badge?': type({
          title: 'string',
          description: 'string',
          remote_badge_image_url: 'string',
          'credits_awarded?': 'number.integer',
          'allow_multiple_awards?': 'boolean',
        }),
      }),
    )
    .output(BadgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBadgesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(BadgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiBadgesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiBadgesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'badge?': type({
          'title?': 'string',
          'description?': 'string',
          'credits_awarded?': 'number.integer',
          'allow_multiple_awards?': 'boolean',
        }),
      }),
    )
    .output(BadgeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardCampaigns: t.procedure.output(type(BillboardCampaignSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBillboardCampaigns: t.procedure
    .input(BillboardCampaignSchema)
    .output(BillboardCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardCampaignsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(BillboardCampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBillboardCampaignsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').describe('The campaign name (required)'),
        'organization_id?': type('number.integer | null').describe(
          'Optional organization that owns the campaign',
        ),
        'expires_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Timestamp when the campaign expires and its billboards are taken down'),
        'max_impressions_count?': type('number.integer').describe(
          "Total impression cap across the campaign's billboards (0 means no cap)",
        ),
        'max_clicks_count?': type('number.integer').describe(
          "Total click cap across the campaign's billboards (0 means no cap)",
        ),
        'ideal_daily_impressions?': type('number.integer').describe(
          'Target daily impressions for automated 10-minute titration (0 disables pacing)',
        ),
        'delivery_throttle_rate?': type('number').describe(
          'Current automated pass-through delivery rate (0.0 to 1.0) managed by the titration worker',
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(BillboardCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboards: t.procedure.output(type(BillboardSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiBillboards: t.procedure
    .input(type({}))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillboardsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBillboardsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        body: type({}),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiBillboardsIdUnpublish: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBillboardsPreview: t.procedure
    .input(
      type({
        'body_markdown?': type('string').describe('The text (in markdown or raw HTML) of the ad'),
        'minimized_body_markdown?': type('string | null').describe(
          'Optional minimized markdown copy',
        ),
        'placement_area?': type(
          type.enumerated(
            'sidebar_left',
            'sidebar_left_2',
            'sidebar_right',
            'sidebar_right_second',
            'sidebar_right_third',
            'feed_first',
            'feed_second',
            'feed_third',
            'home_hero',
            'footer',
            'page_fixed_bottom',
            'post_fixed_bottom',
            'post_body_bottom',
            'post_body_bottom_secondary',
            'post_sidebar',
            'post_sidebar_secondary',
            'post_comments',
            'post_comments_secondary',
            'post_comments_mid',
            'digest_first',
            'digest_second',
            'external_feed',
            'agent_post',
            'agent_page',
          ),
        ).or('null'),
        'render_mode?': "'forem_markdown' | 'raw'",
      }),
    )
    .output(
      type({ 'processed_html?': 'string | null', 'minimized_processed_html?': 'string | null' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      type({
        'page?': 'string',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'a_id?': 'string',
        'p_id?': 'string',
      }),
    )
    .output(type(CommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCommentsPreview: t.procedure
    .input(
      type({ 'body_markdown?': type('string').describe('The comment body in Markdown format') }),
    )
    .output(type({ 'processed_html?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConcepts: t.procedure
    .input(
      type({ 'page?': 'number.integer', 'per_page?': 'number.integer', 'days?': 'number.integer' }),
    )
    .output(type(ConceptSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsId: t.procedure
    .input(type({ id: 'number.integer', 'days?': 'number.integer' }))
    .output(ConceptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConceptsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'concept?': type({
          'score?': 'number',
          'description?': 'string',
          'similarity_threshold?': 'number',
        }),
      }),
    )
    .output(ConceptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsIdArticles: t.procedure
    .input(
      type({
        id: 'number.integer',
        'sort?': 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminConcepts: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(type(ConceptSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminConcepts: t.procedure
    .input(
      type({
        'concept?': type({
          name: 'string',
          'description?': 'string',
          'parent_id?': 'number.integer | null',
          'similarity_threshold?': 'number',
          'score?': 'number',
        }),
      }),
    )
    .output(ConceptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminConceptsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ConceptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminConceptsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiAdminConceptsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'concept?': type({
          'name?': 'string',
          'description?': 'string',
          'parent_id?': 'number.integer | null',
          'similarity_threshold?': 'number',
          'score?': 'number',
        }),
      }),
    )
    .output(ConceptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminConceptsIdTriggerLookback: t.procedure
    .input(type({ id: 'number.integer', days: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConceptsSearch: t.procedure
    .input(type({ q: 'string', 'per_page?': 'number.integer', 'threshold?': 'number' }))
    .output(
      type(
        type({
          'id?': 'number.integer',
          'name?': 'string',
          'slug?': 'string',
          'description?': 'string | null',
          'parent_id?': 'number.integer | null',
          'score?': 'number',
          'similarity_threshold?': 'number | null',
          'created_at?': 'string',
          'updated_at?': 'string',
          'distance?': 'number',
          'similarity?': 'number',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      type({
        'type_of?': "'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'",
        'scope?': "'top_level'",
        'members?': 'boolean',
        'parent_event_id?': 'number.integer',
        'child_event_id?': 'number.integer',
      }),
    )
    .output(type(EventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEvents: t.procedure
    .input(EventInputSchema)
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEventsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEventsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiEventsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        event: type({
          title: 'string',
          event_name_slug: 'string',
          event_variation_slug: 'string',
          'description?': 'string | null',
          'body_markdown?': 'string | null',
          'full_details?': type('string | null').describe('Full text dump of all event details.'),
          'primary_stream_url?': 'string | null',
          'published?': 'boolean',
          'elevated?': 'boolean',
          'priority_elevation?': type('boolean').describe(
            'Prioritize this event first (chronologically) in the elevated homepage sidebar section. Setting this to true also marks the event as elevated.',
          ),
          'allow_articles?': 'boolean',
          'bg_color_hex?': 'string | null',
          start_time: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          end_time: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'type_of?':
            "'live_stream' | 'takeover' | 'other' | 'challenge' | 'meetup' | 'conference'",
          'organization_id?': 'number.integer | null',
          'cover_image?': type('File | null').describe(
            'Social sharing (og:image) and event card image upload (1200x630, 1.91:1; multipart/form-data).',
          ),
          'banner_image?': type('File | null').describe(
            'Wide page banner image upload (1600x320, 5:1; multipart/form-data).',
          ),
          'tag_list?': 'string | null',
          'parent_event_ids?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
          'sub_event_ids?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
          'sub_event_memberships?': type(
            type({
              child_event_id: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'position?': 'number.integer',
              'role?': 'string | null',
              'featured?': 'boolean',
            }),
          ).array(),
          'data?': type(type({})).or('null'),
        }),
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEventsEventIdMemberships: t.procedure
    .input(type({ event_id: 'number.integer' }))
    .output(EventMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEventsEventIdMemberships: t.procedure
    .input(
      type({
        event_id: 'number.integer',
        event_membership: type({
          'child_event_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'position?': type('number.integer').describe(
            'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
          ),
          'role?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
            ),
          ).or('null'),
          'featured?': 'boolean',
        }),
      }),
    )
    .output(EventMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiEventsEventIdMembershipsId: t.procedure
    .input(type({ event_id: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEventsEventIdMembershipsId: t.procedure
    .input(
      type({
        event_id: 'number.integer',
        id: 'number.integer',
        event_membership: type({
          'child_event_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'position?': type('number.integer').describe(
            'Ordering index within the parent event. On POST, omitting position appends after existing sub-events; on PATCH, omitting position preserves the existing order.',
          ),
          'role?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
            ),
          ).or('null'),
          'featured?': 'boolean',
        }),
      }),
    )
    .output(EventMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiFeedbackMessagesId: t.procedure
    .input(type({ id: 'number.integer', 'feedback_message?': type({ status: 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFollowsTags: t.procedure.output(type(FollowedTagSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFollowersUsers: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'sort?': 'string',
      }),
    )
    .output(
      type(
        type({
          'type_of?': type('string').describe('user_follower by default'),
          'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The follower's user id",
          ),
          'name?': type('string').describe("The follower's name"),
          'path?': type('string').describe("A path to the follower's profile"),
          'profile_image?': type('string').describe('Profile image (640x640)'),
        }).describe('A follower'),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFollows: t.procedure
    .input(type({ 'user_ids?': 'number.integer[]', 'organization_ids?': 'number.integer[]' }))
    .output(type({ 'outcome?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHealthChecksApp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthChecksDatabase: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealthChecksCache: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiImages: t.procedure.output(ImageUrlSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiImagesGenerate: t.procedure
    .input(
      type({
        prompt: type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('A description of the image to generate.'),
        'aspect_ratio?': type(
          "'1:1' | '2:3' | '3:2' | '3:4' | '4:3' | '4:5' | '5:4' | '9:16' | '16:9' | '21:9'",
        ).describe("Aspect ratio of the image. Defaults to this Forem's cover image shape."),
      }),
    )
    .output(ImageUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInstance: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1OpenapiJson: t.procedure
    .output(type({ openapi: 'string', info: type({}), paths: type({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdArticleAnalytics: t.procedure
    .input(
      type({
        organization_id: 'number.integer',
        'page?': 'number.integer >= 1 & number.integer <= 1000',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type(
        type({
          id: 'number.integer',
          title: 'string',
          path: 'string',
          url: 'string',
          user_id: 'number.integer',
          organization_id: 'number.integer',
          published_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          updated_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          page_views_count: 'number.integer',
          public_reactions_count: 'number.integer',
          comments_count: 'number.integer',
          'daily?': type(
            type({
              date: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              page_views: 'number.integer',
              comments: 'number.integer',
              reactions: type({
                total: 'number.integer',
                like: 'number.integer',
                readinglist: 'number.integer',
                unicorn: 'number.integer',
                exploding_head: 'number.integer',
                raised_hands: 'number.integer',
                fire: 'number.integer',
              }),
            }),
          )
            .array()
            .describe('Present only when start and end are given.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdArticleReactions: t.procedure
    .input(
      type({
        organization_id: 'number.integer',
        'article_id?': 'number.integer',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number.integer >= 1 & number.integer <= 1000',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type(
        type({
          article_id: 'number.integer',
          category: 'string',
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          user: type({
            user_id: 'number.integer',
            username: 'string',
            name: 'string',
            github_username: 'string | null',
            twitter_username: 'string | null',
          }),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameUsers: t.procedure
    .input(
      type({
        organization_id_or_username: 'string',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameListings: t.procedure
    .input(type({ organization_id_or_username: 'string' }))
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsOrganizationIdOrUsernameArticles: t.procedure
    .input(
      type({
        organization_id_or_username: 'string',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizations: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(OrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrganizations: t.procedure.input(OrganizationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOrganizationsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOrganizationsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'type_of?': 'string',
        'username?': 'string',
        'name?': 'string',
        'summary?': 'string',
        'twitter_username?': 'string',
        'github_username?': 'string',
        'url?': 'string',
        'location?': 'string',
        'joined_at?': 'string',
        'tech_stack?': 'string',
        'tag_line?': 'string | null',
        'story?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrganizationsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPages: t.procedure
    .input(
      type({
        'organization_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'event_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'kind?': "'embed'",
      }),
    )
    .output(type(PageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPages: t.procedure
    .input(
      type({
        'title?': type('string').describe('Title of the page'),
        'slug?': type('string').describe(
          'Used to link to this page in URLs, must be unique and URL-safe',
        ),
        'description?': type('string').describe(
          'For internal use, helps similar pages from one another',
        ),
        'body_markdown?': type('string').describe(
          'The text (in markdown) of the page (required unless the template is embed_html)',
        ),
        'body_html?': type('string').describe(
          'For embed_html organization pages, the HTML document (required for them)',
        ),
        'slug_suffix?': type('string').describe(
          'For organization pages, the part of the slug after the organization prefix',
        ),
        'body_json?': type('string').describe('For JSON pages, the JSON body'),
        'is_top_level_path?': type('boolean').describe(
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
        ),
        'organization_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the organization the page belongs to'),
        'event_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the event the page belongs to'),
        'position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Display order position for organization pages',
        ),
        'show_in_navigation?': type('boolean').describe(
          'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
        ),
        'template?': type(
          "'contained' | 'full_within_layout' | 'nav_bar_included' | 'json' | 'css' | 'txt' | 'embed_html'",
        ).describe('Controls what kind of layout the page is rendered in'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPagesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPagesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        title: type('string').describe('Title of the page'),
        slug: type('string').describe(
          'Used to link to this page in URLs, must be unique and URL-safe',
        ),
        description: type('string').describe(
          'For internal use, helps similar pages from one another',
        ),
        'body_markdown?': type('string | null').describe(
          'The text (in markdown) of the ad (required)',
        ),
        'body_json?': type('string | null').describe('For JSON pages, the JSON body'),
        'body_html?': type('string | null').describe(
          'Raw HTML. For embed_html organization pages, the sandboxed HTML document',
        ),
        'is_top_level_path?': type('boolean').describe(
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
        ),
        'social_image?': type(type({})).or('null'),
        'organization_id?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The ID of the organization the page belongs to, if any'),
        'event_id?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The ID of the event the page belongs to, if any'),
        'position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Display order position for organization pages',
        ),
        'show_in_navigation?': type('boolean').describe(
          'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
        ),
        template: type(
          "'contained' | 'full_within_layout' | 'nav_bar_included' | 'json' | 'css' | 'txt' | 'embed_html'",
        ).describe('Controls what kind of layout the page is rendered in'),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPagesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPagesPreview: t.procedure
    .input(
      type({
        'body_markdown?': type('string').describe('The text (in markdown) of the page'),
        'body_html?': type('string | null').describe(
          'Raw HTML for site admin pages when body_markdown is omitted',
        ),
        'organization_id?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe(
            'The ID of the organization the page belongs to, if previewing an organization page',
          ),
      }),
    )
    .output(type({ 'processed_html?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPodcastEpisodes: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'username?': 'string',
      }),
    )
    .output(type(PodcastEpisodeIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileImagesUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactionsToggle: t.procedure
    .input(
      type({
        category: "'like' | 'unicorn' | 'exploding_head' | 'raised_hands' | 'fire'",
        reactable_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        reactable_type: "'Comment' | 'Article' | 'User'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReactions: t.procedure
    .input(
      type({
        category: "'like' | 'unicorn' | 'exploding_head' | 'raised_hands' | 'fire'",
        reactable_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        reactable_type: "'Comment' | 'Article' | 'User'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReadinglist: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRecommendedArticlesLists: t.procedure
    .input(type({ 'page?': 'number.integer', 'search?': 'string' }))
    .output(type(RecommendedArticlesListSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRecommendedArticlesLists: t.procedure
    .input(
      type({
        'name?': 'string',
        placement_area: 'string',
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        user_id: 'number.integer',
        'article_ids?': 'number.integer[]',
      }),
    )
    .output(RecommendedArticlesListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRecommendedArticlesListsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(RecommendedArticlesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRecommendedArticlesListsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': 'string',
        'placement_area?': 'string',
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user_id?': 'number.integer',
        'article_ids?': 'number.integer[]',
      }),
    )
    .output(RecommendedArticlesListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRelatedArticles: t.procedure
    .input(
      type({
        organization_id: 'number.integer',
        'mode?': "'keyword' | 'hybrid'",
        q: type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'sort?': "'recent' | 'relevance'",
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer >= 1 & number.integer <= 1000',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type(
        type(ArticleIndexSchema).and(
          type({
            discovery_match: type("'keyword' | 'semantic'").array(),
            'discovery_rank?': type('number').describe(
              'Relevance score, comparable within one response only.',
            ),
          }),
        ),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminRequestRedirects: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(type(RequestRedirectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminRequestRedirects: t.procedure
    .input(
      type({
        'request_redirect?': type({
          original_url: 'string',
          destination_url: 'string',
          request_domain: 'string',
        }),
      }),
    )
    .output(RequestRedirectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminRequestRedirectsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(RequestRedirectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminRequestRedirectsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminRequestRedirectsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'request_redirect?': type({
          'original_url?': 'string',
          'destination_url?': 'string',
          'request_domain?': 'string',
        }),
      }),
    )
    .output(RequestRedirectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubforems: t.procedure.output(type(SubforemSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSurveys: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'active?': 'boolean',
      }),
    )
    .output(type(SurveySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSurveys: t.procedure
    .input(SurveyInputSchema)
    .output(SurveyWithPollsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveysIdOrSlug: t.procedure
    .input(type({ id_or_slug: 'string' }))
    .output(SurveyWithPollsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSurveysIdOrSlug: t.procedure.input(type({ id_or_slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiSurveysIdOrSlug: t.procedure
    .input(
      type({
        id_or_slug: 'string',
        survey: type({
          'title?': type('string').describe('Title of the survey'),
          'survey_type_of?': type(
            "'community_pulse' | 'industry' | 'fun' | 'beta_testing'",
          ).describe('Survey category'),
          'type_of?': type("'community_pulse' | 'industry' | 'fun' | 'beta_testing'").describe(
            'Survey category (alias of survey_type_of)',
          ),
          'active?': type('boolean').describe('Whether the survey is active'),
          'display_title?': type('boolean').describe('Whether to show the title to respondents'),
          'allow_resubmission?': type('boolean').describe(
            'Whether users can submit multiple times',
          ),
          'daily_email_distributions?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Daily email distributions count'),
          'extra_email_context_paragraph?': type('string | null').describe(
            'Optional context paragraph for emails',
          ),
          'target_response_count?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Target response count'),
          'target_completion_date?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Target completion date in the future'),
          'polls?': type(
            type({
              'id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the poll to update, omit for new polls'),
              'prompt_markdown?': type('string').describe('Question text in markdown'),
              'poll_type_of?': type(
                "'single_choice' | 'multiple_choice' | 'scale' | 'text_input'",
              ).describe('Poll type'),
              'type_of?': type(
                "'single_choice' | 'multiple_choice' | 'scale' | 'text_input'",
              ).describe('Poll type (alias of poll_type_of)'),
              'position?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Display order within survey'),
              'scale_min?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Minimum value for scale polls'),
              'scale_max?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Maximum value for scale polls'),
              '_destroy?': type('boolean').describe('Set to true to destroy this poll'),
              'poll_options?': type(
                type({
                  'id?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('ID of the option to update, omit for new options'),
                  'markdown?': type('string').describe('Option markdown text'),
                  'supplementary_text?': type('string').describe('Optional supplementary text'),
                  'position?': type(
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  ).describe('Display order within poll'),
                  '_destroy?': type('boolean').describe('Set to true to destroy this option'),
                }),
              ).array(),
            }),
          ).array(),
        }),
      }),
    )
    .output(SurveyWithPollsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveysIdOrSlugPollVotes: t.procedure
    .input(
      type({
        id_or_slug: 'string',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'after?': 'number.integer',
      }),
    )
    .output(type(PollVoteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSurveysIdOrSlugPollTextResponses: t.procedure
    .input(
      type({
        id_or_slug: 'string',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'after?': 'number.integer',
      }),
    )
    .output(type(PollTextResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'name?': 'string',
      }),
    )
    .output(type(TagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTags: t.procedure
    .input(
      type({
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'pretty_name?': 'string | null',
        'short_summary?': 'string | null',
        'wiki_body_markdown?': 'string | null',
        'supported?': 'boolean',
        'bg_color_hex?': 'string | null',
        'text_color_hex?': 'string | null',
        'context_note_instructions?': 'string | null',
      }),
    )
    .output(ExtendedTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsSupported: t.procedure.output(type(TagSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiTagsId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'pretty_name?': 'string | null',
        'short_summary?': 'string | null',
        'wiki_body_markdown?': 'string | null',
        'supported?': 'boolean',
        'bg_color_hex?': 'string | null',
        'text_color_hex?': 'string | null',
        'context_note_instructions?': 'string | null',
      }),
    )
    .output(ExtendedTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTagsIdModerators: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'username?': 'string',
      }),
    )
    .output(
      type({
        tag_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tag_name: 'string',
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        username: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTagsIdModerators: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'username?': 'string',
      }),
    )
    .output(
      type({
        tag_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        tag_name: 'string',
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        username: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrends: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(TrendSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrendsIdOrSlug: t.procedure
    .input(type({ id_or_slug: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTrendsTrendIdOrSlugArticles: t.procedure
    .input(
      type({
        trend_id_or_slug: 'string',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(ArticleIndexSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdSuspend: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdLimited: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdLimited: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdSpam: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdSpam: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdTrusted: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdTrusted: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdBaseSubscriber: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersIdBaseSubscriber: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersMe: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersSearch: t.procedure
    .input(type({ email: 'string' }))
    .output(ExtendedUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUsersIdUnpublish: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsers: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'email?': 'string',
        'username?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsers: t.procedure.input(UserInviteParamSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUsersId: t.procedure.input(type({ id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiAdminUsersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': 'string',
        'username?': 'string',
        'summary?': 'string',
        'location?': 'string',
        'website_url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdEmail: t.procedure
    .input(type({ id: 'number.integer', email: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdStatus: t.procedure
    .input(type({ id: 'number.integer', status: 'string', 'note?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUsersIdNotificationSettings: t.procedure
    .input(
      type({
        id: 'number.integer',
        notification_setting: type({
          'email_newsletter?': 'boolean',
          'email_digest_periodic?': 'boolean',
          'email_comment_notifications?': 'boolean',
          'email_follower_notifications?': 'boolean',
          'email_mention_notifications?': 'boolean',
          'email_unread_notifications?': 'boolean',
          'email_badge_notifications?': 'boolean',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersIdMerge: t.procedure
    .input(type({ id: 'number.integer', merge_user_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsersUserIdNotes: t.procedure.input(type({ user_id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUsersUserIdNotes: t.procedure
    .input(type({ user_id: 'number.integer', content: 'string', 'reason?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUsersUserIdIdentities: t.procedure
    .input(type({ user_id: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersUserIdIdentities: t.procedure
    .input(
      type({ user_id: 'number.integer', provider: 'string', uid: 'string', 'username?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUsersUserIdIdentitiesId: t.procedure
    .input(type({ user_id: 'number.integer', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUsersIdentitiesBulk: t.procedure
    .input(
      type({
        provider: 'string',
        identities: type(
          type({
            user_id: 'number.integer',
            uid: type('string').describe(
              'Provider UID (non-blank UTF-8 without NUL bytes, at most 2,000 bytes).',
            ),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVideos: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(type(VideoArticleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
