import { t, type UnwrapSchema } from 'elysia'
import {
  AgentSessionIndexSchema,
  ArticleIndexSchema,
  BadgeSchema,
  BadgeAchievementSchema,
  BillboardSchema,
  BillboardCampaignSchema,
  CommentSchema,
  ConceptSchema,
  EventSchema,
  ExtendedUserSchema,
  FollowedTagSchema,
  MyUserSchema,
  OrganizationSchema,
  PageSchema,
  PodcastEpisodeIndexSchema,
  PollTextResponseSchema,
  PollVoteSchema,
  ProfileImageSchema,
  RecommendedArticlesListSchema,
  RequestRedirectSchema,
  SegmentSchema,
  SubforemSchema,
  SurveySchema,
  TagSchema,
  TrendSchema,
  UserSchema,
  VideoArticleSchema,
} from '../../components/schemas'

export const ApiModel = {
  getAgentSessionsResponse200: t.Array(AgentSessionIndexSchema),
  createAgentSessionBody: t.Object({
    title: t.Optional(
      t.String({ description: 'Title for the session (auto-generated if omitted)' }),
    ),
    curated_data: t.String({
      description: 'JSON string of curated session data with messages array and metadata.',
    }),
    s3_key: t.Optional(
      t.String({ description: 'S3 object key from presign endpoint (optional).' }),
    ),
    tool_name: t.Optional(
      t.UnionEnum(
        [
          'antigravity_cli',
          'claude_code',
          'codex',
          'gemini_cli',
          'github_copilot',
          'opencode',
          'pi',
        ],
        {
          description: 'Tool that produced the session (e.g. claude_code, codex).',
          default: undefined,
        },
      ),
    ),
  }),
  getAgentSessionByIdParams: t.Object({ id: t.String() }),
  presignAgentSessionBody: t.Object({
    content_length: t.Integer({
      minimum: 1,
      maximum: 10485760,
      description: 'Exact size of the raw transcript in bytes.',
    }),
  }),
  presignAgentSessionResponse200: t.Object({
    s3_key: t.String(),
    presigned_url: t.String(),
    headers: t.Object(
      { 'Content-Type': t.String(), 'Content-Length': t.String(), 'x-amz-acl': t.String() },
      {
        description:
          'Headers to send with the PUT to presigned_url. Each is part of the signature.',
      },
    ),
  }),
  getAgentSessionRawUrlParams: t.Object({ id: t.String() }),
  getAgentSessionRawUrlResponse200: t.Object({ raw_url: t.String() }),
  getApiAnalyticsTotalsQuery: t.Object({
    article_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiAnalyticsHistoricalQuery: t.Object({
    start: t.String(),
    end: t.Optional(t.String()),
    article_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiAnalyticsPast_dayQuery: t.Object({
    article_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiAnalyticsReferrersQuery: t.Object({
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    article_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiAnalyticsTop_contributorsQuery: t.Object({
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    article_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiAnalyticsFollower_engagementQuery: t.Object({
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
  }),
  getApiAnalyticsDashboardQuery: t.Object({
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    article_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    organization_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiAnalyticsHeatmapQuery: t.Object({ end: t.Optional(t.String()) }),
  getArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
    tag: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    tags_exclude: t.Optional(t.String()),
    username: t.Optional(t.String()),
    state: t.Optional(t.UnionEnum(['fresh', 'rising', 'all'], { default: undefined })),
    top: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 730 })),
    collection_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getArticlesResponse200: t.Array(ArticleIndexSchema),
  searchArticlesQuery: t.Object({
    q: t.Optional(t.String()),
    top: t.Optional(t.Integer({ minimum: 1, maximum: 730 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  searchArticlesResponse200: t.Array(ArticleIndexSchema),
  getLatestArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getLatestArticlesResponse200: t.Array(ArticleIndexSchema),
  getArticleByIdParams: t.Object({ username: t.Integer({ maximum: 9007199254740991 }) }),
  getArticleByIdResponse200: t.Object({}),
  updateArticleParams: t.Object({
    username: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getArticleByPathParams: t.Object({ username: t.String(), slug: t.String() }),
  getArticleByPathResponse200: t.Object({}),
  getUserArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getUserArticlesResponse200: t.Array(ArticleIndexSchema),
  getUserPublishedArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getUserPublishedArticlesResponse200: t.Array(ArticleIndexSchema),
  getUserUnpublishedArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getUserUnpublishedArticlesResponse200: t.Array(ArticleIndexSchema),
  getUserAllArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getUserAllArticlesResponse200: t.Array(ArticleIndexSchema),
  unpublishArticleParams: t.Object({
    username: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  unpublishArticleQuery: t.Object({ note: t.Optional(t.String()) }),
  getApiArticlesSemantic_searchQuery: t.Object({
    q: t.String(),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    threshold: t.Optional(t.Number()),
  }),
  getApiArticlesSemantic_searchResponse200: t.Array(
    t.Object({
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      title: t.Optional(t.String()),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      cover_image: t.Optional(t.Union([t.String(), t.Null()])),
      slug: t.Optional(t.String()),
      path: t.Optional(t.String()),
      url: t.Optional(t.String()),
      comments_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      public_reactions_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      published_at: t.Optional(t.String()),
      distance: t.Optional(t.Number()),
      similarity: t.Optional(t.Number()),
    }),
  ),
  previewArticleResponse200: t.Object({
    processed_html: t.Optional(t.String()),
    body_html: t.Optional(t.String()),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    tags: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    cover_image: t.Optional(t.Union([t.String(), t.Null()])),
    reading_time_minutes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ai_disclosure_level: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  getSegmentsQuery: t.Object({
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getSegmentsResponse200: t.Array(SegmentSchema),
  getSegmentParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getSegmentResponse200: t.Object({}),
  deleteSegmentParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getUsersInSegmentParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getUsersInSegmentQuery: t.Object({
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getUsersInSegmentResponse200: t.Array(UserSchema),
  addUsersToSegmentParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  removeUsersFromSegmentParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getApiBadge_achievementsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiBadge_achievementsResponse200: t.Array(BadgeAchievementSchema),
  postApiBadge_achievementsBody: t.Object({
    badge_achievement: t.Optional(
      t.Object({
        user_id: t.Integer({ maximum: 9007199254740991 }),
        badge_id: t.Integer({ maximum: 9007199254740991 }),
        rewarding_context_message_markdown: t.Optional(t.String()),
        include_default_description: t.Optional(t.Boolean()),
        metadata: t.Optional(t.Object({})),
      }),
    ),
  }),
  postApiBadge_achievementsResponse409: t.Object({
    errors: t.Array(t.String()),
    achievement_id: t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the conflicting achievement awarding the badge to the user.',
    }),
  }),
  getApiBadge_achievementsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiBadge_achievementsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getApiBadgesQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getApiBadgesResponse200: t.Array(BadgeSchema),
  postApiBadgesBody: t.Object({
    badge: t.Optional(
      t.Object({
        title: t.String(),
        description: t.String(),
        remote_badge_image_url: t.String(),
        credits_awarded: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        allow_multiple_awards: t.Optional(t.Boolean()),
      }),
    ),
  }),
  getApiBadgesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiBadgesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  patchApiBadgesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  patchApiBadgesByIdBody: t.Object({
    badge: t.Optional(
      t.Object({
        title: t.Optional(t.String()),
        description: t.Optional(t.String()),
        credits_awarded: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        allow_multiple_awards: t.Optional(t.Boolean()),
      }),
    ),
  }),
  getApiBillboard_campaignsResponse200: t.Array(BillboardCampaignSchema),
  getApiBillboard_campaignsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putApiBillboard_campaignsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getApiBillboardsResponse200: t.Array(BillboardSchema),
  postApiBillboardsBody: t.Object({}),
  postApiBillboardsResponse201: t.Object({}),
  getApiBillboardsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  putApiBillboardsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  putApiBillboardsByIdBody: t.Object({}),
  putApiBillboardsByIdResponse200: t.Object({}),
  putApiBillboardsByIdUnpublishParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  previewBillboardBody: t.Object({
    body_markdown: t.Optional(
      t.String({ description: 'The text (in markdown or raw HTML) of the ad' }),
    ),
    minimized_body_markdown: t.Optional(
      t.Union([t.String({ description: 'Optional minimized markdown copy' }), t.Null()]),
    ),
    placement_area: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        t.Null(),
      ]),
    ),
    render_mode: t.Optional(t.UnionEnum(['forem_markdown', 'raw'], { default: 'forem_markdown' })),
  }),
  previewBillboardResponse200: t.Object({
    processed_html: t.Optional(t.Union([t.String(), t.Null()])),
    minimized_processed_html: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  getCommentsByArticleIdQuery: t.Object({
    page: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
    a_id: t.Optional(t.String()),
    p_id: t.Optional(t.String()),
  }),
  getCommentsByArticleIdResponse200: t.Array(CommentSchema),
  getCommentByIdParams: t.Object({ id: t.String() }),
  previewCommentBody: t.Object({
    body_markdown: t.Optional(t.String({ description: 'The comment body in Markdown format' })),
  }),
  previewCommentResponse200: t.Object({ processed_html: t.Optional(t.String()) }),
  getApiConceptsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    days: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiConceptsResponse200: t.Array(ConceptSchema),
  getApiConceptsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getApiConceptsByIdQuery: t.Object({ days: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  patchApiConceptsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  patchApiConceptsByIdBody: t.Object({
    concept: t.Optional(
      t.Object({
        score: t.Optional(t.Number()),
        description: t.Optional(t.String()),
        similarity_threshold: t.Optional(t.Number()),
      }),
    ),
  }),
  getApiConceptsByIdArticlesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getApiConceptsByIdArticlesQuery: t.Object({
    sort: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiConceptsByIdArticlesResponse200: t.Array(ArticleIndexSchema),
  getApiAdminConceptsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiAdminConceptsResponse200: t.Array(ConceptSchema),
  postApiAdminConceptsBody: t.Object({
    concept: t.Optional(
      t.Object({
        name: t.String(),
        description: t.Optional(t.String()),
        parent_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
        similarity_threshold: t.Optional(t.Number()),
        score: t.Optional(t.Number()),
      }),
    ),
  }),
  getApiAdminConceptsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiAdminConceptsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  patchApiAdminConceptsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  patchApiAdminConceptsByIdBody: t.Object({
    concept: t.Optional(
      t.Object({
        name: t.Optional(t.String()),
        description: t.Optional(t.String()),
        parent_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
        similarity_threshold: t.Optional(t.Number()),
        score: t.Optional(t.Number()),
      }),
    ),
  }),
  postApiAdminConceptsByIdTrigger_lookbackParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiAdminConceptsByIdTrigger_lookbackBody: t.Object({
    days: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiConceptsSearchQuery: t.Object({
    q: t.String(),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    threshold: t.Optional(t.Number()),
  }),
  getApiConceptsSearchResponse200: t.Array(
    t.Object({
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      name: t.Optional(t.String()),
      slug: t.Optional(t.String()),
      description: t.Optional(t.Union([t.String(), t.Null()])),
      parent_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
      score: t.Optional(t.Number()),
      similarity_threshold: t.Optional(t.Union([t.Number(), t.Null()])),
      created_at: t.Optional(t.String()),
      updated_at: t.Optional(t.String()),
      distance: t.Optional(t.Number()),
      similarity: t.Optional(t.Number()),
    }),
  ),
  getEventsQuery: t.Object({
    type_of: t.Optional(
      t.UnionEnum(['live_stream', 'takeover', 'other', 'challenge', 'meetup', 'conference'], {
        default: undefined,
      }),
    ),
    scope: t.Optional(t.Literal('top_level')),
    members: t.Optional(t.Boolean()),
    parent_event_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    child_event_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getEventsResponse200: t.Array(EventSchema),
  getEventByIdParams: t.Object({ event_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteEventParams: t.Object({ event_id: t.Integer({ maximum: 9007199254740991 }) }),
  updateEventParams: t.Object({ event_id: t.Integer({ maximum: 9007199254740991 }) }),
  getEventMembershipsParams: t.Object({ event_id: t.Integer({ maximum: 9007199254740991 }) }),
  createEventMembershipParams: t.Object({ event_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteEventMembershipParams: t.Object({
    event_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateEventMembershipParams: t.Object({
    event_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  patchApiFeedback_messagesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  patchApiFeedback_messagesByIdBody: t.Object({
    feedback_message: t.Optional(t.Object({ status: t.String() })),
  }),
  getFollowedTagsResponse200: t.Array(FollowedTagSchema),
  getFollowersQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
    sort: t.Optional(t.String()),
  }),
  getFollowersResponse200: t.Array(
    t.Object(
      {
        type_of: t.Optional(t.String({ description: 'user_follower by default' })),
        id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        user_id: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: "The follower's user id",
          }),
        ),
        name: t.Optional(t.String({ description: "The follower's name" })),
        path: t.Optional(t.String({ description: "A path to the follower's profile" })),
        profile_image: t.Optional(t.String({ description: 'Profile image (640x640)' })),
      },
      { description: 'A follower' },
    ),
  ),
  postApiFollowsBody: t.Object({
    user_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    organization_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  }),
  postApiFollowsResponse200: t.Object({ outcome: t.Optional(t.String()) }),
  getApiHealth_checksAppHeaders: t.Object({ 'health-check-token': t.Optional(t.String()) }),
  getApiHealth_checksDatabaseHeaders: t.Object({ 'health-check-token': t.Optional(t.String()) }),
  getApiHealth_checksCacheHeaders: t.Object({ 'health-check-token': t.Optional(t.String()) }),
  uploadImageBody: t.Form({ image: t.File({ description: 'The image file to upload.' }) }),
  generateImageBody: t.Object({
    prompt: t.String({ maxLength: 1000, description: 'A description of the image to generate.' }),
    aspect_ratio: t.Optional(
      t.UnionEnum(['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9'], {
        description: "Aspect ratio of the image. Defaults to this Forem's cover image shape.",
        default: undefined,
      }),
    ),
  }),
  getOpenAPIDescriptionResponse200: t.Object({
    openapi: t.String(),
    info: t.Object({}),
    paths: t.Object({}),
  }),
  getOrganizationArticleAnalyticsParams: t.Object({
    organization_id_or_username: t.Integer({ maximum: 9007199254740991 }),
  }),
  getOrganizationArticleAnalyticsQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 30 })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
  getOrganizationArticleAnalyticsResponse200: t.Array(
    t.Object({
      id: t.Integer({ maximum: 9007199254740991 }),
      title: t.String(),
      path: t.String(),
      url: t.String(),
      user_id: t.Integer({ maximum: 9007199254740991 }),
      organization_id: t.Integer({ maximum: 9007199254740991 }),
      published_at: t.Date(),
      updated_at: t.Date(),
      page_views_count: t.Integer({ maximum: 9007199254740991 }),
      public_reactions_count: t.Integer({ maximum: 9007199254740991 }),
      comments_count: t.Integer({ maximum: 9007199254740991 }),
      daily: t.Optional(
        t.Array(
          t.Object({
            date: t.Date(),
            page_views: t.Integer({ maximum: 9007199254740991 }),
            comments: t.Integer({ maximum: 9007199254740991 }),
            reactions: t.Object({
              total: t.Integer({ maximum: 9007199254740991 }),
              like: t.Integer({ maximum: 9007199254740991 }),
              readinglist: t.Integer({ maximum: 9007199254740991 }),
              unicorn: t.Integer({ maximum: 9007199254740991 }),
              exploding_head: t.Integer({ maximum: 9007199254740991 }),
              raised_hands: t.Integer({ maximum: 9007199254740991 }),
              fire: t.Integer({ maximum: 9007199254740991 }),
            }),
          }),
          { description: 'Present only when start and end are given.' },
        ),
      ),
    }),
  ),
  getOrganizationArticleAnalyticsResponse422: t.Object({
    error: t.String(),
    status: t.Integer({ maximum: 9007199254740991, example: 422 }),
  }),
  getOrganizationArticleReactionsParams: t.Object({
    organization_id_or_username: t.Integer({ maximum: 9007199254740991 }),
  }),
  getOrganizationArticleReactionsQuery: t.Object({
    article_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    since: t.Optional(t.Date()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 30 })),
  }),
  getOrganizationArticleReactionsResponse200: t.Array(
    t.Object({
      article_id: t.Integer({ maximum: 9007199254740991 }),
      category: t.String(),
      created_at: t.Date(),
      user: t.Object({
        user_id: t.Integer({ maximum: 9007199254740991 }),
        username: t.String(),
        name: t.String(),
        github_username: t.Union([t.String(), t.Null()]),
        twitter_username: t.Union([t.String(), t.Null()]),
      }),
    }),
  ),
  getOrganizationParams: t.Object({ organization_id_or_username: t.String() }),
  getOrganizationResponse200: t.Object({}),
  getOrgUsersParams: t.Object({ organization_id_or_username: t.String() }),
  getOrgUsersQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getOrgUsersResponse200: t.Array(UserSchema),
  getOrgListingsParams: t.Object({ organization_id_or_username: t.String() }),
  getOrgListingsResponse200: t.Array(t.Object({})),
  getOrgArticlesParams: t.Object({ organization_id_or_username: t.String() }),
  getOrgArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getOrgArticlesResponse200: t.Array(ArticleIndexSchema),
  getOrganizationsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  getOrganizationsResponse200: t.Array(OrganizationSchema),
  getOrganizationByIdParams: t.Object({
    organization_id_or_username: t.Integer({ maximum: 9007199254740991 }),
  }),
  getOrganizationByIdResponse200: t.Object({}),
  putApiOrganizationsByOrganization_id_or_usernameParams: t.Object({
    organization_id_or_username: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  deleteApiOrganizationsByOrganization_id_or_usernameParams: t.Object({
    organization_id_or_username: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getApiPagesQuery: t.Object({
    organization_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    event_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    kind: t.Optional(t.Literal('embed')),
  }),
  getApiPagesResponse200: t.Array(PageSchema),
  postApiPagesBody: t.Object({
    title: t.Optional(t.String({ description: 'Title of the page' })),
    slug: t.Optional(
      t.String({ description: 'Used to link to this page in URLs, must be unique and URL-safe' }),
    ),
    description: t.Optional(
      t.String({ description: 'For internal use, helps similar pages from one another' }),
    ),
    body_markdown: t.Optional(
      t.String({
        description:
          'The text (in markdown) of the page (required unless the template is embed_html)',
      }),
    ),
    body_html: t.Optional(
      t.String({
        description: 'For embed_html organization pages, the HTML document (required for them)',
      }),
    ),
    slug_suffix: t.Optional(
      t.String({
        description: 'For organization pages, the part of the slug after the organization prefix',
      }),
    ),
    body_json: t.Optional(t.String({ description: 'For JSON pages, the JSON body' })),
    is_top_level_path: t.Optional(
      t.Boolean({
        description:
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      }),
    ),
    organization_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the organization the page belongs to',
      }),
    ),
    event_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The ID of the event the page belongs to',
      }),
    ),
    position: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Display order position for organization pages',
      }),
    ),
    show_in_navigation: t.Optional(
      t.Boolean({
        description:
          'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
        default: true,
      }),
    ),
    template: t.Optional(
      t.UnionEnum(
        ['contained', 'full_within_layout', 'nav_bar_included', 'json', 'css', 'txt', 'embed_html'],
        {
          description: 'Controls what kind of layout the page is rendered in',
          default: 'contained',
        },
      ),
    ),
  }),
  getApiPagesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  putApiPagesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  deleteApiPagesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  previewPageBody: t.Object({
    body_markdown: t.Optional(t.String({ description: 'The text (in markdown) of the page' })),
    body_html: t.Optional(
      t.Union([
        t.String({ description: 'Raw HTML for site admin pages when body_markdown is omitted' }),
        t.Null(),
      ]),
    ),
    organization_id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The ID of the organization the page belongs to, if previewing an organization page',
        }),
        t.Null(),
      ]),
    ),
  }),
  previewPageResponse200: t.Object({ processed_html: t.Optional(t.String()) }),
  getPodcastEpisodesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
    username: t.Optional(t.String()),
  }),
  getPodcastEpisodesResponse200: t.Array(PodcastEpisodeIndexSchema),
  getProfileImageParams: t.Object({ username: t.String() }),
  getProfileImageResponse200: t.Object({}),
  postApiReactionsToggleQuery: t.Object({
    category: t.UnionEnum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire'], {
      default: undefined,
    }),
    reactable_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    reactable_type: t.UnionEnum(['Comment', 'Article', 'User'], { default: undefined }),
  }),
  postApiReactionsQuery: t.Object({
    category: t.UnionEnum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire'], {
      default: undefined,
    }),
    reactable_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    reactable_type: t.UnionEnum(['Comment', 'Article', 'User'], { default: undefined }),
  }),
  getReadinglistQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
  }),
  getReadinglistResponse200: t.Array(ArticleIndexSchema),
  getApiRecommended_articles_listsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  getApiRecommended_articles_listsResponse200: t.Array(RecommendedArticlesListSchema),
  postApiRecommended_articles_listsBody: t.Object({
    name: t.Optional(t.String()),
    placement_area: t.String(),
    expires_at: t.Optional(t.Date()),
    user_id: t.Integer({ maximum: 9007199254740991 }),
    article_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  }),
  getApiRecommended_articles_listsByIdParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  patchApiRecommended_articles_listsByIdParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  patchApiRecommended_articles_listsByIdBody: t.Object({
    name: t.Optional(t.String()),
    placement_area: t.Optional(t.String()),
    expires_at: t.Optional(t.Date()),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    article_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  }),
  getRelatedArticlesQuery: t.Object({
    organization_id: t.Integer({ maximum: 9007199254740991 }),
    mode: t.Optional(t.UnionEnum(['keyword', 'hybrid'], { default: 'keyword' })),
    q: t.String({ maxLength: 500 }),
    sort: t.Optional(t.UnionEnum(['recent', 'relevance'], { default: 'recent' })),
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 30 })),
  }),
  getRelatedArticlesResponse200: t.Array(
    t.Intersect([
      ArticleIndexSchema,
      t.Object({
        discovery_match: t.Array(t.UnionEnum(['keyword', 'semantic'], { default: undefined })),
        discovery_rank: t.Optional(
          t.Number({ description: 'Relevance score, comparable within one response only.' }),
        ),
      }),
    ]),
  ),
  getApiAdminRequest_redirectsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiAdminRequest_redirectsResponse200: t.Array(RequestRedirectSchema),
  postApiAdminRequest_redirectsBody: t.Object({
    request_redirect: t.Optional(
      t.Object({
        original_url: t.String(),
        destination_url: t.String(),
        request_domain: t.String(),
      }),
    ),
  }),
  getApiAdminRequest_redirectsByIdParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiAdminRequest_redirectsByIdParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  patchApiAdminRequest_redirectsByIdParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  patchApiAdminRequest_redirectsByIdBody: t.Object({
    request_redirect: t.Optional(
      t.Object({
        original_url: t.Optional(t.String()),
        destination_url: t.Optional(t.String()),
        request_domain: t.Optional(t.String()),
      }),
    ),
  }),
  getApiSubforemsResponse200: t.Array(SubforemSchema),
  getSurveysQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
    active: t.Optional(t.Boolean()),
  }),
  getSurveysResponse200: t.Array(SurveySchema),
  getSurveyByIdOrSlugParams: t.Object({ id_or_slug: t.String() }),
  deleteApiSurveysById_or_slugParams: t.Object({ id_or_slug: t.String() }),
  patchApiSurveysById_or_slugParams: t.Object({ id_or_slug: t.String() }),
  getSurveyPollVotesParams: t.Object({ id_or_slug: t.String() }),
  getSurveyPollVotesQuery: t.Object({
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
    after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSurveyPollVotesResponse200: t.Array(PollVoteSchema),
  getSurveyPollTextResponsesParams: t.Object({ id_or_slug: t.String() }),
  getSurveyPollTextResponsesQuery: t.Object({
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 30 })),
    after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSurveyPollTextResponsesResponse200: t.Array(PollTextResponseSchema),
  getTagsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
    name: t.Optional(t.String()),
  }),
  getTagsResponse200: t.Array(TagSchema),
  createTagBody: t.Object({
    name: t.String({ maxLength: 30, example: 'javascript' }),
    pretty_name: t.Optional(t.Union([t.String(), t.Null()])),
    short_summary: t.Optional(t.Union([t.String(), t.Null()])),
    wiki_body_markdown: t.Optional(t.Union([t.String(), t.Null()])),
    supported: t.Optional(t.Boolean()),
    bg_color_hex: t.Optional(t.Union([t.String({ example: '#1E90FF' }), t.Null()])),
    text_color_hex: t.Optional(t.Union([t.String({ example: '#FFFFFF' }), t.Null()])),
    context_note_instructions: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  createTagResponse422: t.Object({
    error: t.String(),
    status: t.Integer({ maximum: 9007199254740991, example: 422 }),
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Existing tag id, present only for duplicate names',
      }),
    ),
  }),
  getSupportedTagsResponse200: t.Array(TagSchema),
  updateTagParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  updateTagBody: t.Object({
    pretty_name: t.Optional(t.Union([t.String(), t.Null()])),
    short_summary: t.Optional(t.Union([t.String(), t.Null()])),
    wiki_body_markdown: t.Optional(t.Union([t.String(), t.Null()])),
    supported: t.Optional(t.Boolean()),
    bg_color_hex: t.Optional(t.Union([t.String({ example: '#1E90FF' }), t.Null()])),
    text_color_hex: t.Optional(t.Union([t.String({ example: '#FFFFFF' }), t.Null()])),
    context_note_instructions: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  addTagModeratorParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  addTagModeratorBody: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
    username: t.Optional(t.String({ example: 'ben' })),
  }),
  addTagModeratorResponse201: t.Object({
    tag_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    tag_name: t.String(),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    username: t.String(),
  }),
  removeTagModeratorParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  removeTagModeratorBody: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
    username: t.Optional(t.String({ example: 'ben' })),
  }),
  removeTagModeratorResponse200: t.Object({
    tag_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    tag_name: t.String(),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    username: t.String(),
  }),
  getTrendsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  getTrendsResponse200: t.Array(TrendSchema),
  getTrendParams: t.Object({ trend_id_or_slug: t.String() }),
  getTrendResponse200: t.Object({}),
  getTrendArticlesParams: t.Object({ trend_id_or_slug: t.String() }),
  getTrendArticlesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  getTrendArticlesResponse200: t.Array(ArticleIndexSchema),
  suspendUserParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  limitUserParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  unLimitUserParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  spamUserParams: t.Object({ id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }) }),
  unSpamUserParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  trustUserParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  unTrustUserParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  addBaseSubscriberParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  removeBaseSubscriberParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getUserMeResponse200: t.Object({}),
  getUserParams: t.Object({ id: t.String() }),
  getUserResponse200: t.Object({}),
  searchUsersQuery: t.Object({ email: t.String() }),
  unpublishUserParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getApiAdminUsersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    email: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  getApiAdminUsersByUser_idParams: t.Object({ user_id: t.Integer({ maximum: 9007199254740991 }) }),
  patchApiAdminUsersByUser_idParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  patchApiAdminUsersByUser_idBody: t.Object({
    name: t.Optional(t.String()),
    username: t.Optional(t.String()),
    summary: t.Optional(t.String()),
    location: t.Optional(t.String()),
    website_url: t.Optional(t.String()),
  }),
  putApiAdminUsersByUser_idEmailParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiAdminUsersByUser_idEmailBody: t.Object({ email: t.String() }),
  putApiAdminUsersByUser_idStatusParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiAdminUsersByUser_idStatusBody: t.Object({
    status: t.String(),
    note: t.Optional(t.String()),
  }),
  putApiAdminUsersByUser_idNotification_settingsParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiAdminUsersByUser_idNotification_settingsBody: t.Object({
    notification_setting: t.Object({
      email_newsletter: t.Optional(t.Boolean()),
      email_digest_periodic: t.Optional(t.Boolean()),
      email_comment_notifications: t.Optional(t.Boolean()),
      email_follower_notifications: t.Optional(t.Boolean()),
      email_mention_notifications: t.Optional(t.Boolean()),
      email_unread_notifications: t.Optional(t.Boolean()),
      email_badge_notifications: t.Optional(t.Boolean()),
    }),
  }),
  postApiAdminUsersByUser_idMergeParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiAdminUsersByUser_idMergeBody: t.Object({
    merge_user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiAdminUsersByUser_idNotesParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiAdminUsersByUser_idNotesParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiAdminUsersByUser_idNotesBody: t.Object({
    content: t.String(),
    reason: t.Optional(t.String()),
  }),
  getApiAdminUsersByUser_idIdentitiesParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiAdminUsersByUser_idIdentitiesParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiAdminUsersByUser_idIdentitiesBody: t.Object({
    provider: t.String(),
    uid: t.String(),
    username: t.Optional(t.String()),
  }),
  deleteApiAdminUsersByUser_idIdentitiesByIdParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiAdminUsersIdentitiesBulkBody: t.Object({
    provider: t.String(),
    identities: t.Array(
      t.Object({
        user_id: t.Integer({ maximum: 9007199254740991 }),
        uid: t.String({
          description: 'Provider UID (non-blank UTF-8 without NUL bytes, at most 2,000 bytes).',
        }),
      }),
    ),
  }),
  videosQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 24 })),
  }),
  videosResponse200: t.Array(VideoArticleSchema),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
