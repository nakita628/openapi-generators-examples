import { Elysia, t } from 'elysia'
import {
  AgentSessionIndexSchema,
  AgentSessionShowSchema,
  ArticleSchema,
  ArticleFlareTagSchema,
  ArticleIndexSchema,
  BadgeSchema,
  BadgeAchievementSchema,
  BillboardSchema,
  BillboardCampaignSchema,
  CommentSchema,
  ConceptSchema,
  ConceptDailyMetricSchema,
  EventSchema,
  EventInputSchema,
  EventMembershipSchema,
  EventMembershipInputSchema,
  EventMembershipsResponseSchema,
  EventScheduleSummarySchema,
  EventSummarySchema,
  ExtendedTagSchema,
  ExtendedUserSchema,
  FollowedTagSchema,
  ImageUrlSchema,
  MyUserSchema,
  OrganizationSchema,
  PageSchema,
  PodcastEpisodeIndexSchema,
  PollSchema,
  PollOptionSchema,
  PollTextResponseSchema,
  PollVoteSchema,
  ProfileImageSchema,
  RecommendedArticlesListSchema,
  RequestRedirectSchema,
  SegmentSchema,
  SegmentUserIdsSchema,
  SharedOrganizationSchema,
  SharedPodcastSchema,
  SharedUserSchema,
  SubforemSchema,
  SurveySchema,
  SurveyInputSchema,
  SurveyWithPollsSchema,
  TagSchema,
  TrendSchema,
  UserSchema,
  UserInviteParamSchema,
  VideoArticleSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AgentSessionIndex: AgentSessionIndexSchema,
    AgentSessionShow: AgentSessionShowSchema,
    Article: ArticleSchema,
    ArticleFlareTag: ArticleFlareTagSchema,
    ArticleIndex: ArticleIndexSchema,
    Badge: BadgeSchema,
    BadgeAchievement: BadgeAchievementSchema,
    Billboard: BillboardSchema,
    BillboardCampaign: BillboardCampaignSchema,
    Comment: CommentSchema,
    Concept: ConceptSchema,
    ConceptDailyMetric: ConceptDailyMetricSchema,
    Event: EventSchema,
    EventInput: EventInputSchema,
    EventMembership: EventMembershipSchema,
    EventMembershipInput: EventMembershipInputSchema,
    EventMembershipsResponse: EventMembershipsResponseSchema,
    EventScheduleSummary: EventScheduleSummarySchema,
    EventSummary: EventSummarySchema,
    ExtendedTag: ExtendedTagSchema,
    ExtendedUser: ExtendedUserSchema,
    FollowedTag: FollowedTagSchema,
    ImageUrl: ImageUrlSchema,
    MyUser: MyUserSchema,
    Organization: OrganizationSchema,
    Page: PageSchema,
    PodcastEpisodeIndex: PodcastEpisodeIndexSchema,
    Poll: PollSchema,
    PollOption: PollOptionSchema,
    PollTextResponse: PollTextResponseSchema,
    PollVote: PollVoteSchema,
    ProfileImage: ProfileImageSchema,
    RecommendedArticlesList: RecommendedArticlesListSchema,
    RequestRedirect: RequestRedirectSchema,
    Segment: SegmentSchema,
    SegmentUserIds: SegmentUserIdsSchema,
    SharedOrganization: SharedOrganizationSchema,
    SharedPodcast: SharedPodcastSchema,
    SharedUser: SharedUserSchema,
    Subforem: SubforemSchema,
    Survey: SurveySchema,
    SurveyInput: SurveyInputSchema,
    SurveyWithPolls: SurveyWithPollsSchema,
    Tag: TagSchema,
    Trend: TrendSchema,
    User: UserSchema,
    UserInviteParam: UserInviteParamSchema,
    VideoArticle: VideoArticleSchema,
  })
  .get('/api/agent_sessions', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getAgentSessionsResponse200, 401: t.Void() },
    detail: {
      tags: ['agent_sessions'],
      summary: "list the authenticated user's agent sessions",
      description:
        "Retrieve a list of the authenticated user's agent sessions.\n\n### Agent Sessions Overview:\n- Agent sessions represent coding conversation transcripts uploaded from CLI tools (like Claude Code).\n- Used by the developer portal to render interactive walkthroughs or session summaries.\n- Requires authentication.",
      operationId: 'getAgentSessions',
    },
  })
  .post('/api/agent_sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createAgentSessionBody,
    response: { 201: 'AgentSessionIndex', 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['agent_sessions'],
      summary: 'upload a new agent session',
      description:
        'Upload a new agent session.\n\n### S3 Upload Workflow:\n1. Call the S3 presign endpoint to obtain a direct upload URL for the raw session transcript file.\n2. Upload the raw transcript to S3 with a PUT to `presigned_url`, sending exactly the returned `headers`.\n3. Send a POST request to this endpoint with the S3 key (`s3_key`) and the pre-parsed, curated JSON payload (`curated_data`).',
      operationId: 'createAgentSession',
    },
  })
  .get('/api/agent_sessions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAgentSessionByIdParams,
    response: { 200: 'AgentSessionShow', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['agent_sessions'],
      summary: 'show details for an agent session',
      description:
        'Retrieve details for a single agent session by unique slug or ID.\n\n### Integration Tip:\n- Returns the complete session structure including parsed message logs, token counts, slices, and tool execution metadata.',
      operationId: 'getAgentSessionById',
    },
  })
  .post('/api/agent_sessions/presign', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.presignAgentSessionBody,
    response: {
      200: ApiModel.presignAgentSessionResponse200,
      401: t.Void(),
      422: t.Void(),
      429: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['agent_sessions'],
      summary: 'request a presigned URL to upload raw session transcript to S3',
      description:
        'Generate an S3 presigned PUT URL and object key for uploading raw session transcripts directly to S3.\n\n### Upload Rules:\n- Declare the exact size of the file in bytes as `content_length`. The maximum is 10485760 bytes (10MB), the same limit applied to curated session data.\n- PUT the file to `presigned_url` within 15 minutes, sending exactly the returned `headers`. The size is part of the signature, so S3 rejects a body of any other length.\n- Rate limited per user to a configurable number of URLs per configurable window (by default 20 per hour), counted whether or not a session is later created. Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable uploads.',
      operationId: 'presignAgentSession',
    },
  })
  .get('/api/agent_sessions/:id/raw_url', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAgentSessionRawUrlParams,
    response: { 200: ApiModel.getAgentSessionRawUrlResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['agent_sessions'],
      summary: 'request a presigned S3 GET URL to download the raw session transcript',
      description:
        'Retrieve a temporary presigned GET URL to download the original raw transcript file from S3.',
      operationId: 'getAgentSessionRawUrl',
    },
  })
  .get('/api/analytics/totals', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAnalyticsTotalsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['analytics'],
      summary: 'Retrieve analytics totals',
      description:
        "Retrieve aggregated lifetime stats (views, reactions, comments) for articles.\n\n### Scope Control:\n- Specify `article_id` to query a single post's metrics.\n- Specify `organization_id` to retrieve metrics across all articles owned by the target organization.",
      operationId: 'getApiAnalyticsTotals',
    },
  })
  .get('/api/analytics/historical', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAnalyticsHistoricalQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['analytics'],
      summary: 'Retrieve historical analytics',
      description:
        'Retrieve historical analytics data graphed over a time range.\n\n### Time Range Formats:\n- **start**: Start date (e.g. `2024-01-01`). Required.\n- **end**: End date (e.g. `2024-01-31`). Defaults to current date if omitted.',
      operationId: 'getApiAnalyticsHistorical',
    },
  })
  .get('/api/analytics/past_day', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAnalyticsPast_dayQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['analytics'],
      summary: 'Retrieve analytics for the past day',
      description:
        'Retrieve real-time hourly analytics statistics for the last 24 hours. Used for live graphs.',
      operationId: 'getApiAnalyticsPast_day',
    },
  })
  .get('/api/analytics/referrers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAnalyticsReferrersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['analytics'],
      summary: 'Retrieve referrer analytics',
      description:
        'Retrieve traffic referring domains and URL source tracking metrics for articles.',
      operationId: 'getApiAnalyticsReferrers',
    },
  })
  .get('/api/analytics/top_contributors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAnalyticsTop_contributorsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['analytics'],
      summary: 'Retrieve top contributors analytics',
      description: 'Retrieve top organization contributors ordered by article engagement scores.',
      operationId: 'getApiAnalyticsTop_contributors',
    },
  })
  .get('/api/analytics/follower_engagement', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAnalyticsFollower_engagementQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['analytics'],
      summary: 'Retrieve follower engagement analytics',
      description: 'Retrieve stats detailing new follower growth and engagement over time.',
      operationId: 'getApiAnalyticsFollower_engagement',
    },
  })
  .get('/api/analytics/dashboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAnalyticsDashboardQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['analytics'],
      summary: 'Retrieve dashboard analytics bundle',
      description:
        'Retrieve a complete bundled metrics package (totals, history, top posts) for rendering dashboard landing pages.',
      operationId: 'getApiAnalyticsDashboard',
    },
  })
  .get('/api/analytics/heatmap', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAnalyticsHeatmapQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['analytics'],
      summary: 'Retrieve heatmap activity',
      description:
        'Retrieve user activity heatmap metrics (commits, posts, reactions) grouped by weekdays and hours.',
      operationId: 'getApiAnalyticsHeatmap',
    },
  })
  .get('/api/articles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getArticlesQuery,
    response: { 200: ApiModel.getArticlesResponse200 },
    detail: {
      tags: ['articles'],
      summary: 'Published articles',
      description:
        'This endpoint allows the client to retrieve a list of articles.\n\n"Articles" are all the posts that users create on DEV/Forem that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but are referred to as articles within the code.\n\nBy default it will return featured, published articles ordered by descending popularity.\n\nIt supports pagination, each page will contain `30` articles by default.\n\n### Query Parameter Usage Tips:\n- **Filtering by Tags**:\n  - Use `tag` to filter articles containing a single exact tag (e.g. `tag=discuss`).\n  - Use `tags` to retrieve articles containing *any* of the comma-separated list of tags (e.g. `tags=javascript,css`).\n  - Use `tags_exclude` to filter out articles containing any of the comma-separated list of tags (e.g. `tags_exclude=node,java`).\n- **Filtering by User / Organization**:\n  - Use `username` to retrieve articles belonging to a specific User or Organization. Articles are returned in reverse chronological publication order.\n- **State Options**:\n  - Use `state=fresh` to fetch fresh articles.\n  - Use `state=rising` to fetch rising/trending articles.\n  - Combine `state=all` with `username` to fetch up to `1000` articles (both published and unpublished) from that user/organization in a single page.\n- **Top / Popularity**:\n  - Use `top=N` to return the most popular articles published in the last `N` days (e.g. `top=7` for top articles of the week, `top=30` for top of the month). This parameter can be combined with `tag` to find top articles in a specific niche.\n- **Collections**:\n  - Use `collection_id` to retrieve articles belonging to a specific collection/series, sorted chronologically.\n- **Pagination Limits**:\n  - Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`. Provide a valid `api-key` header to paginate deeper.',
      operationId: 'getArticles',
    },
  })
  .post('/api/articles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Article',
    response: { 201: t.Void(), 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Publish article',
      description:
        "This endpoint allows the client to create a new article.\n\n\"Articles\" are all the posts that users create on DEV/Forem that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but are referred to as articles within the code.\n\n### Body Parameter Tips:\n- **title**: A compelling and descriptive title for the article.\n- **body_markdown**: The main text of the article in Markdown format. You can use standard Markdown as well as Forem-specific Liquid tags (e.g., `{% embed ... %}`). You can also include YAML front matter at the very beginning of the markdown to specify metadata such as tags, series, and cover image.\n- **published**: Set to `true` to immediately publish the article and make it visible in feeds. Set to `false` (default) to save it as a draft.\n- **tags**: An array of up to 4 tag strings, e.g. `['ruby', 'rails']`. Tags help categorize your post and improve discoverability.\n- **series**: Group articles together by specifying a series name. If the series does not exist, it will be created.\n- **main_image**: Absolute URL of the cover image for the article. Use `POST /api/images` to upload an image, or `POST /api/images/generate` to generate one, and get back a URL to use here or in `body_markdown`.\n- **canonical_url**: If this post was originally published elsewhere, specify the canonical URL to maintain SEO integrity.\n- **description**: A short summary of the article used for previews and SEO meta description.\n- **ai_disclosure_level**: AI tooling usage disclosure (`not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`). Omitting it records `not_disclosed`; an unrecognized value returns `422`. Ignored when the Forem has AI disclosure turned off.",
      operationId: 'createArticle',
    },
  })
  .get('/api/articles/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchArticlesQuery,
    response: { 200: ApiModel.searchArticlesResponse200 },
    detail: {
      tags: ['articles'],
      summary: 'Search for articles',
      description:
        'This endpoint allows the client to search for articles.\n\n### Search Guidance:\n- **q**: The search query term. Matches against article titles, tags, and body content.\n- **top**: Restricts search results to articles published within the last `N` days.\n- **page** & **per_page**: Standard pagination support. Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`; provide a valid `api-key` header to paginate deeper.',
      operationId: 'searchArticles',
    },
  })
  .get('/api/articles/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getLatestArticlesQuery,
    response: { 200: ApiModel.getLatestArticlesResponse200 },
    detail: {
      tags: ['articles'],
      summary: 'Published articles sorted by published date',
      description:
        'This endpoint allows the client to retrieve a list of articles ordered strictly by descending publication date.\n\n### Usage Tips:\n- Bypasses all Forem/DEV feed personalization and popularity algorithms.\n- Ideal for building RSS feeds, chronological timelines, or "latest posts" widgets.\n- Supports standard `page` and `per_page` query parameters. Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`; provide a valid `api-key` header to paginate deeper.',
      operationId: 'getLatestArticles',
    },
  })
  .get('/api/articles/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getArticleByIdParams,
    response: { 200: ApiModel.getArticleByIdResponse200, 404: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Published article by id',
      description:
        'This endpoint allows the client to retrieve a single published article given its unique numerical `id`.\n\n### Integration Tip:\n- Returns the complete serialized article object including its HTML/markdown representation, tags, and author profile details.\n- To retrieve an article using its URL path structure instead of its numeric ID, use the `/api/articles/{username}/{slug}` endpoint.',
      operationId: 'getArticleById',
    },
  })
  .put('/api/articles/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateArticleParams,
    body: 'Article',
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Update an article by id',
      description:
        "This endpoint allows the client to update an existing article by its unique numerical `id`.\n\n### Authorization Constraints:\n- The API key provided must belong to the author of the article, an admin of the article's organization, or a site admin.\n- Edits by anyone other than the author are recorded in the audit log.\n- Returns `404` if the article does not exist or the API key's user may not edit it.\n- Supports updating individual fields such as `title`, `body_markdown`, `published`, `tags`, `ai_disclosure_level`, etc.\n- An unrecognized `ai_disclosure_level` returns `422` (allowed: `not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`).\n- Setting `published: false` on an already published article will revert it to draft status.",
      operationId: 'updateArticle',
    },
  })
  .get('/api/articles/:username/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getArticleByPathParams,
    response: { 200: ApiModel.getArticleByPathResponse200, 404: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Published article by path',
      description:
        'This endpoint allows the client to retrieve a single published article given its `username` and `slug` (the URL-friendly path identifier).\n\n### Usage Tip:\n- Handy for resolving absolute Forem/DEV article URLs (e.g., `https://dev.to/username/slug`) into their corresponding API data models.',
      operationId: 'getArticleByPath',
    },
  })
  .get('/api/articles/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUserArticlesQuery,
    response: { 200: ApiModel.getUserArticlesResponse200, 401: t.Void() },
    detail: {
      tags: ['articles', 'users'],
      summary: "User's articles",
      description:
        'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserArticles',
    },
  })
  .get('/api/articles/me/published', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUserPublishedArticlesQuery,
    response: { 200: ApiModel.getUserPublishedArticlesResponse200, 401: t.Void() },
    detail: {
      tags: ['articles', 'users'],
      summary: "User's published articles",
      description:
        'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserPublishedArticles',
    },
  })
  .get('/api/articles/me/unpublished', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUserUnpublishedArticlesQuery,
    response: { 200: ApiModel.getUserUnpublishedArticlesResponse200, 401: t.Void() },
    detail: {
      tags: ['articles', 'users'],
      summary: "User's unpublished articles",
      description:
        'This endpoint allows the client to retrieve a list of unpublished articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nUnpublished articles will be in reverse chronological creation order.\n\nIt will return unpublished articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserUnpublishedArticles',
    },
  })
  .get('/api/articles/me/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUserAllArticlesQuery,
    response: { 200: ApiModel.getUserAllArticlesResponse200, 401: t.Void() },
    detail: {
      tags: ['articles', 'users'],
      summary: "User's all articles",
      description:
        'This endpoint allows the client to retrieve a list of all articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nIt will return both published and unpublished articles with pagination.\n\nUnpublished articles will be at the top of the list in reverse chronological creation order. Published articles will follow in reverse chronological publication order.\n\nBy default a page will contain 30 articles.',
      operationId: 'getUserAllArticles',
    },
  })
  .put('/api/articles/:username/unpublish', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unpublishArticleParams,
    query: ApiModel.unpublishArticleQuery,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Unpublish an article',
      description:
        "This endpoint allows the client to unpublish an article.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThe article will be unpublished and will no longer be visible to the public. It will remain\nin the database and will set back to draft status on the author's posts dashboard. Any\nnotifications associated with the article will be deleted. Any comments on the article\nwill remain.",
      operationId: 'unpublishArticle',
    },
  })
  .get('/api/articles/semantic_search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiArticlesSemantic_searchQuery,
    response: {
      200: ApiModel.getApiArticlesSemantic_searchResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Perform a semantic fuzzy search on articles',
      description:
        "Allows authenticated clients to search articles using Forem's hybrid lexical (Algolia/database) and semantic embeddings search pipeline, with optional Jev shortlist re-ranking.",
      operationId: 'getApiArticlesSemantic_search',
    },
  })
  .post('/api/articles/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Article',
    response: { 200: ApiModel.previewArticleResponse200, 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Preview an article',
      description:
        "This endpoint allows the client to preview an article's rendered HTML and parsed front matter without saving it to the database.",
      operationId: 'previewArticle',
    },
  })
  .get('/api/segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSegmentsQuery,
    response: { 200: ApiModel.getSegmentsResponse200, 401: t.Void() },
    detail: {
      tags: ['segments'],
      summary: 'Manually managed audience segments',
      description:
        'Retrieve a list of manually managed audience segments.\n\n### Audience Segments Overview:\n- Audience Segments are cohorts of users grouped together for targeting announcements, features, or promotional campaign banners (Billboards).\n- This endpoint lists manual cohorts created and maintained by site administrators.\n- Requires administrator privileges.\n\nThe endpoint supports pagination, and each page will contain `30` segments by default.',
      operationId: 'getSegments',
    },
  })
  .post('/api/segments', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void(), 401: t.Void() },
    detail: {
      tags: ['segments'],
      summary: 'Create a manually managed audience segment',
      description:
        'Create a new manually managed audience segment.\n\n### Usage Guidance:\n- Used by administrators to define a new target cohort group.\n- Users can be added or removed in bulk later via segment member endpoints.',
      operationId: 'createSegment',
    },
  })
  .get('/api/segments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSegmentParams,
    response: { 200: ApiModel.getSegmentResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['segments'],
      summary: 'A manually managed audience segment',
      description:
        'Retrieve details of a single manually-managed audience segment specified by ID.\n\n### Integration Tip:\n- Includes segment type (`manual`), configuration, and metadata.\n- Automatic/system-generated segments cannot be queried or updated via this endpoint.',
      operationId: 'getSegment',
    },
  })
  .delete('/api/segments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteSegmentParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['segments'],
      summary: 'Delete a manually managed audience segment',
      description:
        'Delete an audience segment specified by ID.\n\n### Constraints:\n- Audience segments cannot be deleted if they are currently assigned to any active or pending Billboards.',
      operationId: 'deleteSegment',
    },
  })
  .get('/api/segments/:id/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUsersInSegmentParams,
    query: ApiModel.getUsersInSegmentQuery,
    response: { 200: ApiModel.getUsersInSegmentResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['segments'],
      summary: 'Users in a manually managed audience segment',
      description:
        'Retrieve a paginated list of users enrolled in the specified manual audience segment.\n\n### Pagination Guidance:\n- Supports standard `page` and `per_page` controls, returning 30 users per page by default.',
      operationId: 'getUsersInSegment',
    },
  })
  .put('/api/segments/:id/add_users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addUsersToSegmentParams,
    body: 'SegmentUserIds',
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['segments'],
      summary: 'Add users to a manually managed audience segment',
      description:
        'Add users in bulk to the specified manual audience segment.\n\n### Bulk Update Behavior:\n- Accepts a JSON array of `user_ids` in the request body.\n- Returns a list of successes and failures. Successful additions include users already present in the segment.',
      operationId: 'addUsersToSegment',
    },
  })
  .put('/api/segments/:id/remove_users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeUsersFromSegmentParams,
    body: 'SegmentUserIds',
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['segments'],
      summary: 'Remove users from a manually managed audience segment',
      description:
        'Remove users in bulk from the specified manual audience segment.\n\n### Bulk Update Behavior:\n- Accepts a JSON array of `user_ids` in the request body.\n- Returns successes (users successfully removed) and failures (users who were not members of the segment).',
      operationId: 'removeUsersFromSegment',
    },
  })
  .get('/api/badge_achievements', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiBadge_achievementsQuery,
    response: { 200: ApiModel.getApiBadge_achievementsResponse200 },
    detail: {
      tags: ['badge_achievements'],
      summary: 'Retrieve all badge achievements',
      description:
        'Retrieve a list of all badge achievements (awarded badges) in the system. Requires administrator privileges.',
      operationId: 'getApiBadge_achievements',
    },
  })
  .post('/api/badge_achievements', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiBadge_achievementsBody,
    response: {
      201: 'BadgeAchievement',
      409: ApiModel.postApiBadge_achievementsResponse409,
      422: t.Void(),
    },
    detail: {
      tags: ['badge_achievements'],
      summary: 'Create a badge achievement',
      description:
        'Award a badge to a user. Requires administrator privileges.  Successful writes log `api_badge_achievement_create` with the actor and target ids in the admin API audit log.\n\n### Integration Tips:\n- **user_id**: The numeric ID of the user receiving the badge.\n- **badge_id**: The numeric ID of the badge being awarded.\n- **rewarding_context_message_markdown**: Optional personalized message shown in the notification or profile feed to explain why the user was awarded the badge.\n- **metadata**: Optional key/value data stored with the achievement for context.\n- If the badge cannot be awarded more than once and the user already holds it, the request is rejected with `409 Conflict`, and the conflicting `achievement_id` is included in the response. A `422` is returned for other request errors.',
      operationId: 'postApiBadge_achievements',
    },
  })
  .get('/api/badge_achievements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBadge_achievementsByIdParams,
    response: { 200: 'BadgeAchievement' },
    detail: {
      tags: ['badge_achievements'],
      summary: "Retrieve a badge achievement's details",
      description: 'Retrieve details of a specific badge award/achievement by ID.',
      operationId: 'getApiBadge_achievementsById',
    },
  })
  .delete('/api/badge_achievements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiBadge_achievementsByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['badge_achievements'],
      summary: 'Delete a badge achievement',
      description:
        'Revoke a badge award by deleting the badge achievement. Requires administrator privileges.  Successful writes log `api_badge_achievement_destroy` with the actor and target ids in the admin API audit log.',
      operationId: 'deleteApiBadge_achievementsById',
    },
  })
  .get('/api/badges', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiBadgesQuery,
    response: { 200: ApiModel.getApiBadgesResponse200 },
    detail: {
      tags: ['badges'],
      summary: 'Retrieve all badges',
      description:
        'Retrieve a list of all badges available on the platform.\n\n### Badges Overview:\n- Badges recognize achievements (e.g., "Top Writer", "Beloved Community Member", or anniversary milestones).\n- Publicly visible on user profiles.',
      operationId: 'getApiBadges',
    },
  })
  .post('/api/badges', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiBadgesBody,
    response: { 201: 'Badge' },
    detail: {
      tags: ['badges'],
      summary: 'Create a badge',
      description:
        'Create a new badge. Requires administrator privileges.  Successful writes log `api_badge_create` with the actor and target ids in the admin API audit log.\n\n### Body Parameter Guidelines:\n- **title**: Unique name for the badge.\n- **description**: Text explanation of the achievement.\n- **remote_badge_image_url**: Public URL to an image asset (PNG, GIF, or SVG) representing the badge icon.\n- **allow_multiple_awards**: Set to `true` if a user can earn the same badge multiple times (e.g. weekly challenges).',
      operationId: 'postApiBadges',
    },
  })
  .get('/api/badges/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBadgesByIdParams,
    response: { 200: 'Badge' },
    detail: {
      tags: ['badges'],
      summary: "Retrieve a badge's details",
      description: 'Retrieve details of a single badge by unique numeric ID.',
      operationId: 'getApiBadgesById',
    },
  })
  .delete('/api/badges/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiBadgesByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['badges'],
      summary: 'Delete a badge',
      description:
        'Delete a badge configuration from the system by ID. Requires administrator privileges.  Successful writes log `api_badge_destroy` with the actor and target ids in the admin API audit log.',
      operationId: 'deleteApiBadgesById',
    },
  })
  .patch('/api/badges/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiBadgesByIdParams,
    body: ApiModel.patchApiBadgesByIdBody,
    response: { 200: 'Badge' },
    detail: {
      tags: ['badges'],
      summary: 'Update a badge',
      description:
        'Update badge details (title, description, credits awarded, etc.) by unique ID. Requires administrator privileges.  Successful writes log `api_badge_update` with the actor and target ids in the admin API audit log.',
      operationId: 'patchApiBadgesById',
    },
  })
  .get('/api/billboard_campaigns', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiBillboard_campaignsResponse200, 401: t.Void() },
    detail: {
      tags: ['billboard_campaigns'],
      summary: 'Billboard campaigns',
      description:
        'Retrieve a paginated list of billboard campaigns. Requires Billboard admin privileges.',
      operationId: 'getApiBillboard_campaigns',
    },
  })
  .post('/api/billboard_campaigns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BillboardCampaign',
    response: { 201: 'BillboardCampaign', 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['billboard_campaigns'],
      summary: 'Create a billboard campaign',
      description:
        'Create a billboard campaign to group billboards under shared delivery caps, an optional end date,\n        and an automated `ideal_daily_impressions` titration target.',
      operationId: 'postApiBillboard_campaigns',
    },
  })
  .get('/api/billboard_campaigns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBillboard_campaignsByIdParams,
    response: { 200: 'BillboardCampaign', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['billboard_campaigns'],
      summary: 'A billboard campaign',
      description:
        'Retrieve a single billboard campaign by ID. Requires Billboard admin privileges.',
      operationId: 'getApiBillboard_campaignsById',
    },
  })
  .put('/api/billboard_campaigns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiBillboard_campaignsByIdParams,
    body: 'BillboardCampaign',
    response: { 200: 'BillboardCampaign', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['billboard_campaigns'],
      summary: 'Update a billboard campaign',
      description:
        "Update a billboard campaign's name, caps, end date, or `ideal_daily_impressions` titration target.\n        Modifying a campaign that governs an approved or Event-owned billboard requires the `modify_approved`\n        Billboard sub-permission. Saving an already-expired `expires_at` or a cap already reached by the\n        campaign's billboards immediately unapproves all approved member billboards and purges affected caches.",
      operationId: 'putApiBillboard_campaignsById',
    },
  })
  .get('/api/billboards', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiBillboardsResponse200, 401: t.Void() },
    detail: {
      tags: ['billboards'],
      summary: 'Billboards',
      description:
        'Retrieve a list of all billboards configured in the system.\n\n        ### Billboards Overview:\n        - Billboards are custom promotional ads, notification banners, or call-to-actions shown on the Forem website.\n        - Requires administrative privileges.\n        - Returned objects include layout code, scheduling parameters, geo-targeting configurations, and custom target audience segment associations.',
      operationId: 'getApiBillboards',
    },
  })
  .post('/api/billboards', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiBillboardsBody,
    response: {
      201: ApiModel.postApiBillboardsResponse201,
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['billboards'],
      summary: 'Create a billboard',
      description:
        'Create a new billboard.  Successful writes log `api_billboard_create` with the actor and target ids in the admin API audit log.\n\n        ### Parameter Options & Tips:\n        - **body_markdown**: The HTML/Markdown advertisement copy.\n        - **placement_area**: Target region in layouts (e.g. `post_comments` below comments, `sidebar` in sidebars, `home_feed` between posts).\n        - **display_to**: Cohort target rules (e.g. `all` for everyone, `logged_in`, `guests`, or customized segments).\n        - **target_geolocations**: Comma-separated ISO codes for country/region targeting.\n        - **approved** & **published**: Set to `true` to activate billboard rotation instantly.\n\n        ### Restricted Billboard admins:\n        A Billboard admin whose grant has restricted sub-permissions gets a 403 naming what is missing when the\n        request would approve or publish a billboard without the `approve` or `publish` sub-permission.',
      operationId: 'postApiBillboards',
    },
  })
  .get('/api/billboards/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBillboardsByIdParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['billboards'],
      summary: 'A billboard (by id)',
      description:
        'Retrieve full configurations of a single billboard by ID. Requires admin credentials.',
      operationId: 'getApiBillboardsById',
    },
  })
  .put('/api/billboards/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiBillboardsByIdParams,
    body: ApiModel.putApiBillboardsByIdBody,
    response: {
      200: ApiModel.putApiBillboardsByIdResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['billboards'],
      summary: 'Update a billboard by ID',
      description:
        "Update an existing billboard's configurations.  Successful writes log `api_billboard_update` with the actor and target ids in the admin API audit log.\n\n        ### Integration Guidance:\n        - Allows changing placement area, geolocations, target segments, or text copy.\n        - Updating an active billboard takes effect instantly in the layout delivery cache.\n\n        ### Restricted Billboard admins:\n        A Billboard admin whose grant has restricted sub-permissions gets a 403 naming what is missing when the\n        update would approve or publish the billboard, or change one that is already approved, without the\n        matching sub-permission (`approve`, `publish` or `modify_approved`). Unpublishing or unapproving a\n        billboard never needs a sub-permission.",
      operationId: 'putApiBillboardsById',
    },
  })
  .put('/api/billboards/:id/unpublish', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiBillboardsByIdUnpublishParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['billboards'],
      summary: 'Unpublish a billboard',
      description:
        'Remove a billboard from active rotation by unpublishing it.  Successful writes log `api_billboard_unpublish` with the actor and target ids in the admin API audit log.\n\n        ### Usage:\n        - Instantly disables display across all pages while keeping the configuration stored in the database for later reactivations or historical reporting.',
      operationId: 'putApiBillboardsByIdUnpublish',
    },
  })
  .post('/api/billboards/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.previewBillboardBody,
    response: { 200: ApiModel.previewBillboardResponse200, 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['billboards'],
      summary: 'Preview a billboard',
      description:
        "Render a billboard's Markdown/HTML copy into `processed_html` and `minimized_processed_html` without saving it.",
      operationId: 'previewBillboard',
    },
  })
  .get('/api/comments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getCommentsByArticleIdQuery,
    response: { 200: ApiModel.getCommentsByArticleIdResponse200, 404: t.Void() },
    detail: {
      tags: ['comments'],
      summary: 'Comments',
      description:
        'This endpoint allows the client to retrieve all comments belonging to an article or podcast episode as threaded conversations.\n\n### Threaded Structure & Pagination Tips:\n- **Threaded Format**: Comments are returned as a tree structure (nested arrays of replies). Each top-level comment contains its nested child comments recursively.\n- **Query Constraints**: You must provide either `a_id` (Article ID) OR `p_id` (Podcast Episode ID) to fetch comments. Specifying both is not supported.\n- **Pagination**: When paginating, the `page` parameter filters the *top-level* comments only. All replies to those top-level comments are returned nested inline, regardless of page index.\n- If the `page` parameter is omitted, the response returns the full comment tree in a single payload.',
      operationId: 'getCommentsByArticleId',
    },
  })
  .get('/api/comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCommentByIdParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['comments'],
      summary: 'Comment by id',
      description:
        'This endpoint allows the client to retrieve a specific comment and all of its nested descendant replies.\n\n### Integration Tip:\n- Handy for linking directly to a deep comment thread or loading individual comment replies on demand.',
      operationId: 'getCommentById',
    },
  })
  .post('/api/comments/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.previewCommentBody,
    response: { 200: ApiModel.previewCommentResponse200, 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['comments'],
      summary: 'Preview a comment',
      description:
        "This endpoint allows the client to preview a comment's rendered HTML from Markdown without saving it.",
      operationId: 'previewComment',
    },
  })
  .get('/api/concepts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiConceptsQuery,
    response: { 200: ApiModel.getApiConceptsResponse200, 401: t.Void() },
    detail: {
      tags: ['concepts'],
      summary: 'Retrieve all accessible concepts',
      description:
        'Retrieve all accessible concepts in the system.\n\n### Concepts Overview:\n- Concepts are semantic tags generated automatically by analyzing article text using ML embeddings (`gemini-embedding-2`), rather than explicit user tags.\n- Primarily used for advanced semantic categorization, automated feeds, and interest mapping.',
      operationId: 'getApiConcepts',
    },
  })
  .get('/api/concepts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiConceptsByIdParams,
    query: ApiModel.getApiConceptsByIdQuery,
    response: { 200: 'Concept', 401: t.Void() },
    detail: {
      tags: ['concepts'],
      summary: 'Retrieve details of a concept',
      description:
        'Retrieve details, settings, and popularity metrics of a single concept by ID.\n\n### Integration Tip:\n- Includes the semantic description, similarity thresholds, parent concept mappings, and scores.',
      operationId: 'getApiConceptsById',
    },
  })
  .patch('/api/concepts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiConceptsByIdParams,
    body: ApiModel.patchApiConceptsByIdBody,
    response: { 200: 'Concept' },
    detail: {
      tags: ['concepts'],
      summary: "Update a concept's metadata",
      description:
        "Update concept metadata such as description, similarity threshold, and custom score.\n\n### Parameter Guidelines:\n- **similarity_threshold**: Cosine distance threshold (range 0.0 to 1.0) determining how closely an article's embedding must align with the concept's anchor embedding to be classified under it.",
      operationId: 'patchApiConceptsById',
    },
  })
  .get('/api/concepts/:id/articles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiConceptsByIdArticlesParams,
    query: ApiModel.getApiConceptsByIdArticlesQuery,
    response: { 200: ApiModel.getApiConceptsByIdArticlesResponse200 },
    detail: {
      tags: ['concepts'],
      summary: 'Retrieve articles mapped to a concept',
      description:
        'Retrieve articles classified under this concept.\n\n### Parameter Guidelines:\n- **sort**: Set to `score` to sort articles by article popularity score descending. If omitted or set to any other value, sorting defaults to cosine similarity (closest first) secondary sorted by article score.',
      operationId: 'getApiConceptsByIdArticles',
    },
  })
  .get('/api/admin/concepts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAdminConceptsQuery,
    response: { 200: ApiModel.getApiAdminConceptsResponse200 },
    detail: {
      tags: ['concepts', 'admin'],
      summary: 'Retrieve all concepts (Admin)',
      description:
        'Retrieve all concepts in the system including system and draft concepts. Admin credentials required.',
      operationId: 'getApiAdminConcepts',
    },
  })
  .post('/api/admin/concepts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiAdminConceptsBody,
    response: { 201: 'Concept' },
    detail: {
      tags: ['concepts', 'admin'],
      summary: 'Create a concept (Admin)',
      description:
        'Create a new Concept.\n\n### Parameters:\n- **name**: Human readable label for the concept.\n- **description**: Detailed semantic definition used to generate the anchor embedding.\n- **similarity_threshold**: Target similarity threshold for categorizing articles under this concept.\n- **parent_id**: ID of parent concept, if establishing a hierarchy.',
      operationId: 'postApiAdminConcepts',
    },
  })
  .get('/api/admin/concepts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAdminConceptsByIdParams,
    response: { 200: 'Concept' },
    detail: {
      tags: ['concepts', 'admin'],
      summary: 'Retrieve concept detail (Admin)',
      description: 'Retrieve full details of a specific concept by ID. Admin credentials required.',
      operationId: 'getApiAdminConceptsById',
    },
  })
  .delete('/api/admin/concepts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiAdminConceptsByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['concepts', 'admin'],
      summary: 'Delete a concept (Admin)',
      description: 'Permanently delete a concept by ID. Admin credentials required.',
      operationId: 'deleteApiAdminConceptsById',
    },
  })
  .patch('/api/admin/concepts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiAdminConceptsByIdParams,
    body: ApiModel.patchApiAdminConceptsByIdBody,
    response: { 200: 'Concept' },
    detail: {
      tags: ['concepts', 'admin'],
      summary: 'Update a concept (Admin)',
      description: 'Update concept properties. Admin credentials required.',
      operationId: 'patchApiAdminConceptsById',
    },
  })
  .post('/api/admin/concepts/:id/trigger_lookback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiAdminConceptsByIdTrigger_lookbackParams,
    body: ApiModel.postApiAdminConceptsByIdTrigger_lookbackBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['concepts', 'admin'],
      summary: 'Trigger concept lookback backfill (Admin)',
      description:
        'Trigger a background backfill worker to scan historical articles published in the last `N` days and evaluate them against this concept.',
      operationId: 'postApiAdminConceptsByIdTrigger_lookback',
    },
  })
  .get('/api/concepts/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiConceptsSearchQuery,
    response: { 200: ApiModel.getApiConceptsSearchResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['concepts'],
      summary: 'Perform a semantic fuzzy search on concepts',
      description:
        "Allows authenticated clients to search concepts using Forem's semantic embeddings database.",
      operationId: 'getApiConceptsSearch',
    },
  })
  .get('/api/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getEventsQuery,
    response: { 200: ApiModel.getEventsResponse200 },
    detail: {
      tags: ['events'],
      summary: 'Retrieve events',
      description:
        'Retrieve a list of events on the platform.\n\n### Query Parameters:\n- **type_of**: Filter events by their type (`live_stream`, `takeover`, `other`, `challenge`, `meetup`, `conference`).\n- **scope**: Set to `top_level` to exclude sub-events that belong to a parent event.\n- **members**: Set to `true` to expand `parent_events`, `sub_events`, and `schedule` metadata inline.\n- **parent_event_id**: Filter to sub-events belonging to a specific parent event ID.\n- **child_event_id**: Filter to parent events containing a specific child event ID.',
      operationId: 'getEvents',
    },
  })
  .post('/api/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventInput',
    response: { 201: 'Event' },
    detail: {
      tags: ['events'],
      summary: 'Create an event',
      description:
        'Create a new event. Requires administrator privileges.\nOptionally pass `parent_event_ids`, `sub_event_ids`, or `sub_event_memberships` to link hierarchy relationships atomically.\n\nSuccessful writes log `api_event_create` with the actor and target ids in the admin API audit log.',
      operationId: 'createEvent',
    },
  })
  .get('/api/events/:event_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEventByIdParams,
    response: { 200: 'Event' },
    detail: {
      tags: ['events'],
      summary: 'Retrieve an event',
      description:
        'Retrieve a single event by ID with visible `parent_events`, `sub_events`, and `schedule`.',
      operationId: 'getEventById',
    },
  })
  .delete('/api/events/:event_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteEventParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['events'],
      summary: 'Delete an event',
      description:
        'Delete an event. Requires administrator privileges.\n\nSuccessful writes log `api_event_destroy` with the actor and target ids in the admin API audit log.',
      operationId: 'deleteEvent',
    },
  })
  .patch('/api/events/:event_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateEventParams,
    body: 'EventInput',
    response: { 200: 'Event' },
    detail: {
      tags: ['events'],
      summary: 'Update an event',
      description:
        'Update an existing event. Requires administrator privileges.\nOptionally pass `parent_event_ids`, `sub_event_ids`, or `sub_event_memberships` to synchronize hierarchy relationships atomically.\n\nSuccessful writes log `api_event_update` with the actor and target ids in the admin API audit log.',
      operationId: 'updateEvent',
    },
  })
  .get('/api/events/:event_id/memberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEventMembershipsParams,
    response: { 200: 'EventMembershipsResponse' },
    detail: {
      tags: ['events'],
      summary: 'Retrieve event hierarchy memberships and schedule',
      description:
        "Retrieve an event's parent events, sub-events, and live/upcoming/past schedule hero resolution.",
      operationId: 'getEventMemberships',
    },
  })
  .post('/api/events/:event_id/memberships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createEventMembershipParams,
    body: 'EventMembershipInput',
    response: { 201: 'EventMembership' },
    detail: {
      tags: ['events'],
      summary: 'Attach a sub-event to a parent event',
      description:
        'Attach an existing event as a sub-event of the given parent event. Requires administrator privileges.\nEnforces self-reference, duplicate, cycle, and maximum depth safeguards.\n\nSuccessful writes log `api_event_membership_create` in the admin API audit log.',
      operationId: 'createEventMembership',
    },
  })
  .delete('/api/events/:event_id/memberships/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteEventMembershipParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['events'],
      summary: 'Detach a sub-event from a parent event',
      description:
        'Remove the membership link between a parent event and a sub-event without deleting either event. Requires administrator privileges.\n\nSuccessful writes log `api_event_membership_destroy` in the admin API audit log.',
      operationId: 'deleteEventMembership',
    },
  })
  .patch('/api/events/:event_id/memberships/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateEventMembershipParams,
    body: 'EventMembershipInput',
    response: { 200: 'EventMembership' },
    detail: {
      tags: ['events'],
      summary: 'Update a sub-event membership',
      description:
        'Update ordering, track/role label, or featured flag on a sub-event membership. Requires administrator privileges.\n\nSuccessful writes log `api_event_membership_update` in the admin API audit log.',
      operationId: 'updateEventMembership',
    },
  })
  .patch('/api/feedback_messages/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiFeedback_messagesByIdParams,
    body: ApiModel.patchApiFeedback_messagesByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['feedback_messages', 'admin'],
      summary: "Update a feedback message's status (Admin)",
      description:
        'Update the status of a user feedback message or report.\n\n### Feedback Messages Overview:\n- Feedback messages are submitted by users via support forms or content abuse reporting modals.\n- Requires Administrator privileges.\n- Used to track moderation/resolution workflows (e.g. marking a spam report as `Resolved`, `Spam`, or `Ignored`).',
      operationId: 'patchApiFeedback_messagesById',
    },
  })
  .get('/api/follows/tags', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getFollowedTagsResponse200, 401: t.Void() },
    detail: {
      tags: ['followed_tags', 'tags'],
      summary: 'Followed Tags',
      description:
        "Retrieve the list of tags followed by the authenticated user.\n\n        ### Integration & Personalization Guidance:\n        - Requires authentication.\n        - Returns tags in ascending/popularity order based on user interactions.\n        - Useful for customizing the home feed interface, constructing personalized sidebar navigation, or displaying a user's customized topic preferences in a dashboard.",
      operationId: 'getFollowedTags',
    },
  })
  .get('/api/followers/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFollowersQuery,
    response: { 200: ApiModel.getFollowersResponse200, 401: t.Void() },
    detail: {
      tags: ['followers'],
      summary: 'Followers',
      description:
        'This endpoint allows the client to retrieve a list of the followers they have.\n\n        ### Integration & Pagination Guidance:\n        - "Followers" are other users registered on the platform who follow the authenticated user.\n        - Supports pagination, defaulting to 80 followers per page.\n        - The `sort` query parameter determines the sorting order based on when the follow relationship was established.',
      operationId: 'getFollowers',
    },
  })
  .post('/api/follows', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiFollowsBody,
    response: { 200: ApiModel.postApiFollowsResponse200 },
    detail: {
      tags: ['follows'],
      summary: 'Follow users or organizations',
      description:
        'Follow users or organizations in bulk on behalf of the authenticated user.\n\n### Bulk Update Behavior:\n- Accepts arrays of `user_ids` and `organization_ids` in the request body.\n- Performs follow actions for all provided identifiers.\n- Highly efficient for onboarding flows or importing social connections.',
      operationId: 'postApiFollows',
    },
  })
  .get('/api/health_checks/app', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiHealth_checksAppHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['health_checks'],
      summary: 'Check app health',
      description:
        'Basic application liveness check.\n\n### Usage Guidance:\n- Verifies that the Rails application process is running and responding to requests.\n- Does not check database or cache connectivity.\n- Typically used by load balancers, container orchestrators (like Kubernetes), or uptime checkers to verify container health.',
      operationId: 'getApiHealth_checksApp',
    },
  })
  .get('/api/health_checks/database', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiHealth_checksDatabaseHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['health_checks'],
      summary: 'Check database connection',
      description:
        'Database connection health check.\n\n### Usage Guidance:\n- Verifies that the application can successfully query the primary PostgreSQL database.\n- Used to monitor database pool status and connection health.',
      operationId: 'getApiHealth_checksDatabase',
    },
  })
  .get('/api/health_checks/cache', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiHealth_checksCacheHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['health_checks'],
      summary: 'Check cache connection',
      description:
        'Cache connection health check.\n\n### Usage Guidance:\n- Verifies that the application can successfully ping the Redis cache instance.\n- Used to monitor cache and background worker queue connection health.',
      operationId: 'getApiHealth_checksCache',
    },
  })
  .post('/api/images', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.uploadImageBody,
    response: { 201: 'ImageUrl', 401: t.Void(), 422: t.Void(), 429: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'upload an image',
      description:
        "Upload an image and get back a URL hosted by this Forem.\n\n### Using the URL:\n- Embed it in an article's `body_markdown`, e.g. `![A description](URL)`.\n- Set it as an article's cover image by passing it as `main_image` when creating or updating an article.\n\n### Limits:\n- One image per request, sent as `multipart/form-data` in the `image` field.\n- Allowed types: jpg, jpeg, jpe, gif, png, ico, bmp, dng, webp. Max 25MB.\n- Rate limited per user to a configurable number of uploads per configurable window (by default 10 per hour). Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable this endpoint.",
      operationId: 'uploadImage',
    },
  })
  .post('/api/images/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.generateImageBody,
    response: { 201: 'ImageUrl', 401: t.Void(), 422: t.Void(), 429: t.Void(), 503: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'generate an image with AI',
      description:
        "Generate an image from a text prompt and get back a URL hosted by this Forem.\n\nThe image follows this Forem's cover image style and, unless `aspect_ratio` is given, is sized for its cover images. Use the URL in `body_markdown` or as an article's `main_image`, just like an uploaded image.\n\n### Limits:\n- `prompt` is required and may be up to 1000 characters.\n- Rate limited per user to a configurable number of generations per configurable window (by default 3 per day). Every attempt counts, including failed ones. Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable this endpoint.\n- Returns `503` if AI image generation is not configured on this Forem.",
      operationId: 'generateImage',
    },
  })
  .get('/api/instance', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['instance'],
      summary: 'Retrieve instance configuration details',
      description:
        'Retrieve configuration details for the current Forem instance.\n\n### Instance Metadata:\n- Bypasses authentication.\n- Returns public Forem version, branding parameters, community guidelines references, and supported features configurations.',
      operationId: 'getApiInstance',
    },
  })
  .get('/api/v1/openapi.json', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getOpenAPIDescriptionResponse200 },
    detail: {
      tags: ['openapi'],
      summary: 'OpenAPI description',
      description:
        'Retrieve the machine-readable OpenAPI contract for this Forem instance.\n\nAutomated clients should use this document instead of inferring endpoint schemas from responses or errors.',
      operationId: 'getOpenAPIDescription',
    },
  })
  .get(
    '/api/organizations/:organization_id_or_username/article_analytics',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getOrganizationArticleAnalyticsParams,
      query: ApiModel.getOrganizationArticleAnalyticsQuery,
      response: {
        200: ApiModel.getOrganizationArticleAnalyticsResponse200,
        401: t.Void(),
        404: t.Void(),
        422: ApiModel.getOrganizationArticleAnalyticsResponse422,
      },
      detail: {
        tags: ['analytics'],
        summary: 'Export article analytics for an organization',
        description:
          'Requires the org_article_analytics organization feature and active membership. Members and admins can export published organization posts with stored lifetime counters. This includes article identifiers, URLs, page views, public reactions and comments. Counters are eventual lifetime totals. updated_at describes the article and is not a cursor for metric changes. Results use the current subforem and ID order. Page size is capped at 100 and page depth at 1000. Pass start and end together (YYYY-MM-DD, UTC, inclusive, at most 90 days) to add a daily series to each article with page views, comments and reactions by category, including reading list saves (counts only). reactions.total includes saves, as in the historical analytics endpoint. Days without activity are returned with zero counts. Daily values come from eventual rollups, so recent days may still be revised. An article whose rollup has not been built yet returns zeros for every day even if it had activity, and its past days can change once the rollup is first populated. Independent posts that mention the organization are excluded. Responses are never cached.',
        operationId: 'getOrganizationArticleAnalytics',
      },
    },
  )
  .get(
    '/api/organizations/:organization_id_or_username/article_reactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getOrganizationArticleReactionsParams,
      query: ApiModel.getOrganizationArticleReactionsQuery,
      response: {
        200: ApiModel.getOrganizationArticleReactionsResponse200,
        401: t.Void(),
        404: t.Void(),
        422: t.Void(),
      },
      detail: {
        tags: ['organizations'],
        summary: "List reactions on an organization's articles",
        description:
          "Requires the org_article_reactions organization feature and organization admin access. Lists public reactions on the organization's published articles in the current subforem, newest first (created_at, then id). Reading list saves and privileged moderation reactions are never included. Results reflect current reactions, not an event log: removed reactions and reactions from deleted users disappear. Page size is capped at 100 (blank or non-positive values use 30); pages past 1000 return an empty array. Responses are never cached.",
        operationId: 'getOrganizationArticleReactions',
      },
    },
  )
  .get('/api/organizations/:organization_id_or_username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrganizationParams,
    response: { 200: ApiModel.getOrganizationResponse200, 404: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'An organization (by username)',
      description:
        'Retrieve public profile information for a single organization by its username.\n\n### Integration Tip:\n- Bypasses authentication.\n- Returns details like Tech Stack, Tagline, Story, website URLs, and joined date.',
      operationId: 'getOrganization',
    },
  })
  .get('/api/organizations/:organization_id_or_username/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgUsersParams,
    query: ApiModel.getOrgUsersQuery,
    response: { 200: ApiModel.getOrgUsersResponse200, 404: t.Void() },
    detail: {
      tags: ['organizations', 'users'],
      summary: "Organization's users",
      description:
        "Retrieve a list of public user profiles associated with the organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's unique numerical ID OR its string username (slug).\n- Ideal for displaying team member directory lists on organization/brand pages.",
      operationId: 'getOrgUsers',
    },
  })
  .get('/api/organizations/:organization_id_or_username/listings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgListingsParams,
    response: { 200: ApiModel.getOrgListingsResponse200, 404: t.Void() },
    detail: {
      tags: ['organizations', 'listings'],
      summary: "Organization's listings",
      description:
        "This endpoint has been retired and always returns an empty array for an existing organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's numerical ID or its string username (slug).",
      operationId: 'getOrgListings',
    },
  })
  .get('/api/organizations/:organization_id_or_username/articles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrgArticlesParams,
    query: ApiModel.getOrgArticlesQuery,
    response: { 200: ApiModel.getOrgArticlesResponse200, 404: t.Void() },
    detail: {
      tags: ['organizations', 'articles'],
      summary: "Organization's Articles",
      description:
        "Retrieve a list of articles published by the organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's unique numerical ID OR its string username (slug).\n- Returns articles in reverse chronological publication order.\n- Ideal for populating an organization's custom blog feed or publication listing.",
      operationId: 'getOrgArticles',
    },
  })
  .get('/api/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getOrganizationsQuery,
    response: { 200: ApiModel.getOrganizationsResponse200 },
    detail: {
      tags: ['organizations'],
      summary: 'Organizations',
      description:
        'This endpoint allows the client to retrieve a list of Dev organizations.\n\n  It supports pagination, each page will contain 10 tags by default.',
      operationId: 'getOrganizations',
    },
  })
  .post('/api/organizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Organization',
    response: { 201: t.Void(), 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Create an Organization',
      description:
        'This endpoint allows the client to create an organization with the provided parameters.\n        It requires a token from a user with `admin` privileges.',
      operationId: 'createOrganization',
    },
  })
  .get('/api/organizations/:organization_id_or_username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOrganizationByIdParams,
    response: { 200: ApiModel.getOrganizationByIdResponse200, 404: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'An organization (by id)',
      description: 'This endpoint allows the client to retrieve a single organization by their id',
      operationId: 'getOrganizationById',
    },
  })
  .put('/api/organizations/:organization_id_or_username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiOrganizationsByOrganization_id_or_usernameParams,
    body: 'Organization',
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Update an organization by id',
      description: 'This endpoint allows the client to update an existing organization.',
      operationId: 'putApiOrganizationsByOrganization_id_or_username',
    },
  })
  .delete('/api/organizations/:organization_id_or_username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiOrganizationsByOrganization_id_or_usernameParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Delete an Organization by id',
      description:
        'This endpoint allows the client to delete a single organization, specified by id',
      operationId: 'deleteApiOrganizationsByOrganization_id_or_username',
    },
  })
  .get('/api/pages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPagesQuery,
    response: { 200: ApiModel.getApiPagesResponse200, 401: t.Void() },
    detail: {
      tags: ['pages'],
      summary: 'show details for all pages',
      description:
        'Retrieve details for all Page objects in the system.\n\n        ### Pages Overview:\n        - Pages are custom static or dynamic views hosted on the Forem instance.\n        - Publicly visible unless restricted; pages belonging to unpublished events require page or event admin authentication.\n        - Helpful for building custom menus, rendering site policies, or embedding custom forms.\n        - Embed-only HTML pages (`template: "embed_html"`) are never included in this listing.\n\n        ### Organization embed pages:\n        Pass `kind=embed` with `organization_id` to list that organization\'s embed-only HTML pages instead, ordered by creation and including `body_html`, so a client can compare content before updating. This requires authentication as a site page admin, or, when the organization pages feature is enabled for the organization, as one of its admins or a holder of the `Resource Admin: OrganizationPageManagement` role. Other callers receive `401`, and responses are sent with `Cache-Control: private, no-store`.',
      operationId: 'getApiPages',
    },
  })
  .post('/api/pages', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiPagesBody,
    response: { 200: t.Void(), 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['pages'],
      summary: 'pages',
      description:
        'Create a new custom page. Requires site administrative privileges, or organization admin privileges for the specified `organization_id` (when the organization pages feature is enabled). Holders of the `Resource Admin: OrganizationPageManagement` role can also create pages of any organization with the organization pages feature enabled, without being a member; those writes add `via` and `organization_id` to the audit log entry.  Successful writes log `api_page_create` with the actor and target ids in the admin API audit log.\n\n        ### Body Parameter Guidelines:\n        - **title**: Heading displayed at the top of the page.\n        - **slug**: URL path identifier. Must be unique and URL-safe. For organization pages, scoped under `{org_slug}/{suffix}` (with the first page defaulting to `{org_slug}/readme`). For event pages, scoped under `events/{event_name_slug}/{event_variation_slug}/{suffix}` (with `.../readme` acting as the optional Showcase/README landing view).\n        - **body_markdown**: Content written in Markdown format.\n        - **body_json**: Optional JSON payload for API-consumed/structured data pages.\n        - **is_top_level_path**: Set to `true` to serve the page directly at the root (e.g. `/{slug}`) instead of under the default namespace `/page/{slug}`. Use with caution to avoid namespace collisions with core Forem paths.\n        - **template**: Layout styling options (`contained` or custom layouts). Organization Markdown pages always use `full_within_layout`; send `embed_html` to create an organization embed page (see below).\n        - **organization_id**: Optional ID of the organization this page belongs to.\n        - **event_id**: Optional ID of the event this page belongs to.\n        - **position**: Optional display order position for organization or event pages.\n        - **show_in_navigation**: Whether the page appears in organization or event tabs. Defaults to true. Only non-Showcase organization or event pages can set false. Hidden pages remain public at their URL and through the API.\n\n        ### Organization embed pages:\n        Send `template: "embed_html"` with `organization_id` to create an embed-only HTML page, served only inside sandboxed iframes through `{% embed %}`. The same callers who manage the organization\'s pages can create one, and site page admins must supply `organization_id` too.\n        - Only `title`, `description`, `body_html` and `slug` (or `slug_suffix`) are used. The slug is always `{org_slug}/embed/{suffix}`, and either the suffix or the full slug is accepted.\n        - `body_html` is stored as is and never rendered as Markdown or Liquid. It must be at most 256 KB and stay within the HTML nesting depth and element count limits.\n        - An organization can have at most 50 embed pages.\n        - The template is fixed at creation: an embed page can never become a Markdown page, and a Markdown page can never become an embed page.',
      operationId: 'postApiPages',
    },
  })
  .get('/api/pages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPagesByIdParams,
    response: { 200: 'Page' },
    detail: {
      tags: ['pages'],
      summary: 'show details for a page',
      description:
        'Retrieve details for a single Page object specified by ID. Embed-only HTML pages (`template: "embed_html"`) return `404` unless the caller is authenticated and may manage the organization\'s pages (see `GET /api/pages` with `kind=embed`).',
      operationId: 'getApiPagesById',
    },
  })
  .put('/api/pages/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiPagesByIdParams,
    body: 'Page',
    response: { 200: 'Page', 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['pages'],
      summary: 'update details for a page',
      description:
        "Update an existing page's details by ID. `show_in_navigation` controls organization tabs only. Hidden pages remain public at their URL and through the API. Only non-Showcase organization pages can set it to false. Requires site administrative privileges, or organization admin privileges for pages belonging to an organization. Holders of the `Resource Admin: OrganizationPageManagement` role can also update pages of any organization with the organization pages feature enabled, without being a member; those writes add `via` and `organization_id` to the audit log entry. For embed-only HTML pages, only `title`, `description`, `body_html` and `slug` (or `slug_suffix`) are used, the slug stays under `{org_slug}/embed/`, and changing `template` returns `422`; callers who cannot manage the organization's pages receive `404`.  Successful writes log `api_page_update` with the actor and target ids in the admin API audit log.",
      operationId: 'putApiPagesById',
    },
  })
  .delete('/api/pages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiPagesByIdParams,
    response: { 200: 'Page', 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['pages'],
      summary: 'remove a page',
      description:
        'Delete a custom page from the system by ID, including organization embed-only HTML pages. Requires site administrative privileges, or organization admin privileges for pages belonging to an organization. The `Resource Admin: OrganizationPageManagement` role cannot delete pages.  Successful writes log `api_page_destroy` with the actor and target ids in the admin API audit log.',
      operationId: 'deleteApiPagesById',
    },
  })
  .post('/api/pages/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.previewPageBody,
    response: { 200: ApiModel.previewPageResponse200, 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['pages'],
      summary: 'preview a page',
      description:
        "Render a page's Markdown (including organization Liquid tags when `organization_id` is supplied) into HTML without saving it. Requires site administrative privileges, or, for the supplied `organization_id` when the organization pages feature is enabled, organization admin privileges or the `Resource Admin: OrganizationPageManagement` role.",
      operationId: 'previewPage',
    },
  })
  .get('/api/podcast_episodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPodcastEpisodesQuery,
    response: { 200: ApiModel.getPodcastEpisodesResponse200, 404: t.Void() },
    detail: {
      tags: ['podcast_episodes'],
      summary: 'Podcast Episodes',
      description:
        'Retrieve a list of podcast episodes published on the platform.\n\n        ### Integration Guidance:\n        - Bypasses authentication (can be accessed publicly).\n        - Only returns active episodes belonging to published/reachable podcasts.\n        - Episodes are returned in reverse chronological order based on their publication date.\n        - The `username` query parameter is the unique slug of the podcast channel (e.g. `codenewbie`).\n\n        It supports pagination, each page will contain 30 episodes by default.',
      operationId: 'getPodcastEpisodes',
    },
  })
  .get('/api/profile_images/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProfileImageParams,
    response: { 200: ApiModel.getProfileImageResponse200, 404: t.Void() },
    detail: {
      tags: ['profile images'],
      summary: 'A Users or organizations profile image',
      description:
        'Retrieve the profile image URL and configuration for a user or organization by username.\n\n        ### Integration Details:\n        - Bypasses authentication.\n        - Convenient for quickly displaying avatars/icons in comments lists, headers, or sidebar elements without requesting the full user profile model.',
      operationId: 'getProfileImage',
    },
  })
  .post('/api/reactions/toggle', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReactionsToggleQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['reactions'],
      summary: 'toggle reaction',
      description:
        'Toggle a reaction on a target resource (Article, Comment, or User) on behalf of the authenticated user.\n\n        ### Toggle Logic:\n        - **First Request**: Creates a new reaction of the specified category on the reactable target.\n        - **Second Request (with same parameters)**: Deletes the existing reaction.\n        - Particularly useful for simple, interactive UI buttons like "Like", "Unicorn", or "Save" where clicking toggles the active state.',
      operationId: 'postApiReactionsToggle',
    },
  })
  .post('/api/reactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiReactionsQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['reactions'],
      summary: 'create reaction',
      description:
        'Create a reaction on a target resource (Article, Comment, or User) on behalf of the authenticated user.\n\n        ### Usage Details:\n        - Unlike the toggle endpoint, this endpoint is idempotent: multiple requests to react with the same category to the same target will return the existing reaction without deleting it.',
      operationId: 'postApiReactions',
    },
  })
  .get('/api/readinglist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getReadinglistQuery,
    response: { 200: ApiModel.getReadinglistResponse200, 401: t.Void() },
    detail: {
      tags: ['readinglist'],
      summary: 'Readinglist',
      description:
        'Retrieve the list of articles saved to the authenticated user\'s reading list.\n\n        ### Integration Guidance:\n        - Requires authentication.\n        - Under the hood, this endpoint retrieves articles that the user has reacted to with the `"save"` reaction category.\n        - Supports pagination, defaulting to 30 articles per page.\n        - Returned objects conform to the standard `ArticleIndex` schema.',
      operationId: 'getReadinglist',
    },
  })
  .get('/api/recommended_articles_lists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRecommended_articles_listsQuery,
    response: { 200: ApiModel.getApiRecommended_articles_listsResponse200 },
    detail: {
      tags: ['recommended_articles_lists'],
      summary: 'Retrieve all recommended articles lists',
      description:
        'Retrieve a list of all recommended articles lists configured in the system.\n\n### Overview:\n- Recommended Articles Lists are curated selections of articles pinned or recommended in layout regions (e.g. `main_feed` or `sidebar`).\n- Supports search by list name and standard query pagination.\n- Requires Administrator privileges.',
      operationId: 'getApiRecommended_articles_lists',
    },
  })
  .post('/api/recommended_articles_lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiRecommended_articles_listsBody,
    response: { 201: 'RecommendedArticlesList' },
    detail: {
      tags: ['recommended_articles_lists'],
      summary: 'Create or update a recommended articles list',
      description:
        'Create a new recommended articles list or update an existing one. Requires Administrator privileges.\n\n### Body Parameter Guidelines:\n- **name**: Curated list title or label (e.g. "Editor\'s Choice").\n- **placement_area**: Target UI layout region (e.g. `main_feed`, `sidebar_top`, `onboarding`).\n- **expires_at**: ISO 8601 timestamp after which the list recommendation automatically expires.\n- **user_id**: Owner/curator numeric user ID.\n- **article_ids**: Staged array of numeric article IDs to include in the recommendation sequence.',
      operationId: 'postApiRecommended_articles_lists',
    },
  })
  .get('/api/recommended_articles_lists/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRecommended_articles_listsByIdParams,
    response: { 200: 'RecommendedArticlesList' },
    detail: {
      tags: ['recommended_articles_lists'],
      summary: 'Retrieve details of a recommended articles list',
      description:
        'Retrieve full details and nested article lists for a specific recommended articles list by ID. Requires Admin credentials.',
      operationId: 'getApiRecommended_articles_listsById',
    },
  })
  .patch('/api/recommended_articles_lists/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiRecommended_articles_listsByIdParams,
    body: ApiModel.patchApiRecommended_articles_listsByIdBody,
    response: { 200: 'RecommendedArticlesList' },
    detail: {
      tags: ['recommended_articles_lists'],
      summary: 'Update a recommended articles list',
      description:
        'Update an existing recommended articles list by ID. Requires Admin credentials.',
      operationId: 'patchApiRecommended_articles_listsById',
    },
  })
  .get('/api/related_articles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRelatedArticlesQuery,
    response: {
      200: ApiModel.getRelatedArticlesResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Discover public community articles',
      description:
        'Requires active membership and the org_related_articles feature for organization_id. Query supports up to five comma-separated alternative names and date bounds. In keyword matching, a name of several words matches those words next to each other; hybrid semantic candidates are not phrase-filtered and need not contain the phrase. Page size is capped at 100, page at 1000. Keyword mode sorts newest first unless sort=relevance. Each result carries discovery_rank, a relevance score comparable within one response but not across responses. Hybrid mode fuses at most 100 keyword and 100 semantic candidates using reciprocal rank fusion; it is not an exhaustive export. Semantic candidates require cosine distance <= 0.4. Query embeddings are cached for one hour. Missing vectors remain eligible for keyword matches; provider failures fall back to keyword. X-Discovery-Mode reports the effective mode; hybrid also returns X-Discovery-Candidate-Limit: 200 and X-Discovery-Exhaustive: false. discovery_match identifies keyword/semantic sources. Visibility, community, score and publication-date filters apply before candidate limits. Keyword matches include author/org metadata and are not literal body-mention counts.',
      operationId: 'getRelatedArticles',
    },
  })
  .get('/api/admin/request_redirects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAdminRequest_redirectsQuery,
    response: { 200: ApiModel.getApiAdminRequest_redirectsResponse200 },
    detail: {
      tags: ['request_redirects', 'admin'],
      summary: 'Retrieve all request redirects (Admin)',
      description:
        'Retrieve a list of all request redirects configured on the platform.\n\n### Redirects Overview:\n- Redirects map incoming HTTP request paths or domains to specific target destination URLs (301 or 302 redirects).\n- Primarily used for managing vanity URLs, legacy path support, or domain migrations.\n- Requires Administrator privileges.',
      operationId: 'getApiAdminRequest_redirects',
    },
  })
  .post('/api/admin/request_redirects', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiAdminRequest_redirectsBody,
    response: { 201: 'RequestRedirect' },
    detail: {
      tags: ['request_redirects', 'admin'],
      summary: 'Create a request redirect (Admin)',
      description:
        'Create a new request redirect route. Requires Administrator privileges.\n\n### Body Parameter Guidelines:\n- **original_url**: The source path (e.g. `/old-page`) to intercept.\n- **destination_url**: The target destination (e.g. `https://myforem.com/new-page`) to redirect users to.\n- **request_domain**: The domain scope (e.g. `dev.to`) where this redirect rule applies.',
      operationId: 'postApiAdminRequest_redirects',
    },
  })
  .get('/api/admin/request_redirects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAdminRequest_redirectsByIdParams,
    response: { 200: 'RequestRedirect' },
    detail: {
      tags: ['request_redirects', 'admin'],
      summary: "Retrieve a request redirect's details (Admin)",
      description:
        'Retrieve details of a single request redirect route by ID. Requires Admin credentials.',
      operationId: 'getApiAdminRequest_redirectsById',
    },
  })
  .delete('/api/admin/request_redirects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiAdminRequest_redirectsByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['request_redirects', 'admin'],
      summary: 'Delete a request redirect (Admin)',
      description:
        'Delete a request redirect route, disabling the routing intercept immediately. Requires Admin credentials.',
      operationId: 'deleteApiAdminRequest_redirectsById',
    },
  })
  .patch('/api/admin/request_redirects/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiAdminRequest_redirectsByIdParams,
    body: ApiModel.patchApiAdminRequest_redirectsByIdBody,
    response: { 200: 'RequestRedirect' },
    detail: {
      tags: ['request_redirects', 'admin'],
      summary: 'Update a request redirect (Admin)',
      description:
        'Update details (paths or domain scope) of an existing redirect route by ID. Requires Admin credentials.',
      operationId: 'patchApiAdminRequest_redirectsById',
    },
  })
  .get('/api/subforems', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSubforemsResponse200 },
    detail: {
      tags: ['subforems'],
      summary: 'Retrieve all discoverable subforems',
      description:
        'Retrieve a list of all discoverable subforems/communities.\n\n### Subforems Overview:\n- Subforems represent distinct sub-communities or specialized sections hosted within the Forem instance.\n- Bypasses authentication (can be accessed publicly).\n- Returns list of names, slugs, color schemes, and target interests.',
      operationId: 'getApiSubforems',
    },
  })
  .get('/api/surveys', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getSurveysQuery,
    response: { 200: ApiModel.getSurveysResponse200, 401: t.Void() },
    detail: {
      tags: ['surveys'],
      summary: 'List surveys',
      description:
        'Retrieve a list of surveys configured on the platform.\n\n### Surveys Overview:\n- Surveys are admin-defined questionnaires consisting of multiple choice or text polls.\n- Requires Administrator authorization.\n- Supports standard pagination controls and active status filtering.',
      operationId: 'getSurveys',
    },
  })
  .post('/api/surveys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SurveyInput',
    response: { 201: 'SurveyWithPolls', 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['surveys'],
      summary: 'Create a survey',
      description:
        'Create a new survey with optional nested polls and poll options. Requires Administrator privileges.',
      operationId: 'postApiSurveys',
    },
  })
  .get('/api/surveys/:id_or_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSurveyByIdOrSlugParams,
    response: { 200: 'SurveyWithPolls', 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['surveys'],
      summary: 'A survey with polls',
      description:
        'Retrieve a single survey (by ID or slug) with its nested structure.\n\n### Nested Format Details:\n- Returns the target Survey object including all associated Polls, multiple choice options, and configuration states.\n- Requires Administrator authorization.',
      operationId: 'getSurveyByIdOrSlug',
    },
  })
  .delete('/api/surveys/:id_or_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSurveysById_or_slugParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['surveys'],
      summary: 'Delete a survey',
      description: 'Delete an existing survey. Requires Administrator privileges.',
      operationId: 'deleteApiSurveysById_or_slug',
    },
  })
  .patch('/api/surveys/:id_or_slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiSurveysById_or_slugParams,
    body: 'SurveyInput',
    response: { 200: 'SurveyWithPolls', 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['surveys'],
      summary: 'Update a survey',
      description:
        'Update an existing survey, including its polls and options. Requires Administrator privileges.',
      operationId: 'patchApiSurveysById_or_slug',
    },
  })
  .get('/api/surveys/:id_or_slug/poll_votes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSurveyPollVotesParams,
    query: ApiModel.getSurveyPollVotesQuery,
    response: { 200: ApiModel.getSurveyPollVotesResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['surveys'],
      summary: 'Survey poll votes',
      description:
        'Retrieve multiple-choice poll votes for a specific survey.\n\n### Cursor Pagination Tip:\n- Uses cursor-based pagination to safely stream high volumes of voting records.\n- Specify the `after` query parameter with the last retrieved record ID to get the next page.\n- Requires Administrator authorization.',
      operationId: 'getSurveyPollVotes',
    },
  })
  .get('/api/surveys/:id_or_slug/poll_text_responses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSurveyPollTextResponsesParams,
    query: ApiModel.getSurveyPollTextResponsesQuery,
    response: { 200: ApiModel.getSurveyPollTextResponsesResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['surveys'],
      summary: 'Survey poll text responses',
      description:
        'Retrieve free-text poll responses for a specific survey.\n\n### Integration & Cursor Tip:\n- Fetches written user answers for text-input questions.\n- Uses cursor-based pagination (`after` query param) to stream responses.\n- Requires Administrator authorization.',
      operationId: 'getSurveyPollTextResponses',
    },
  })
  .get('/api/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTagsQuery,
    response: { 200: ApiModel.getTagsResponse200 },
    detail: {
      tags: ['tags'],
      summary: 'Tags',
      description:
        'Retrieve a list of tags used on the platform, ordered by popularity.\n\n### Integration Tips:\n- Bypasses authentication (can be accessed publicly).\n- Ordered by overall popularity/usage metrics on the platform.\n- Useful for autocomplete inputs in article editors and tag selection screens in settings.\n- Supports global navigation and explore lists.\n- Pass `name` to look up one tag by its exact name, for example to find its ID.\n  The lookup also finds tags that are not supported.\n\nIt supports pagination, each page will contain 10 tags by default.',
      operationId: 'getTags',
    },
  })
  .post('/api/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.createTagBody,
    response: { 201: 'ExtendedTag', 401: t.Void(), 422: ApiModel.createTagResponse422 },
    detail: {
      tags: ['tags'],
      summary: 'Create a tag',
      description:
        "Create a tag before it appears on an article.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful creation writes an admin API audit entry.\nAccepts a required alphanumeric name of at most 30 characters, plus the optional fields accepted by tag update.\nReturns the same fields as tag update.  A duplicate name returns 422 with an error and the existing tag's id, without changing that tag.",
      operationId: 'createTag',
    },
  })
  .get('/api/tags/supported', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getSupportedTagsResponse200 },
    detail: {
      tags: ['tags'],
      summary: 'Supported tags',
      description:
        "Retrieve every tag supported on the platform (or current subforem), ordered by popularity.\n\n### Integration Tips:\n- Bypasses authentication (can be accessed publicly).\n- Not paginated: returns the complete list of supported tags in a single response.\n- Edge cached; changes to a tag's supported status are purged from the cache automatically.",
      operationId: 'getSupportedTags',
    },
  })
  .put('/api/tags/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTagParams,
    body: ApiModel.updateTagBody,
    response: { 200: 'ExtendedTag', 401: t.Void(), 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['tags'],
      summary: 'Update a tag',
      description:
        "Update a tag's display details and wiki by ID.\n\nRequires an API key that belongs to a super admin, an admin, or a user with the `single_resource_admin` role on Tag. Each update is written to the admin API audit log.\n\n### Body Parameter Guidelines:\n- All fields are optional; only the fields you send are changed.\n- **pretty_name**: Display name for the tag, e.g. `JavaScript` for `javascript`.\n- **short_summary**: Short description shown with the tag.\n- **wiki_body_markdown**: Markdown body of the tag's wiki.\n- **supported**: Whether the tag is supported on the platform.\n- **bg_color_hex** / **text_color_hex**: Tag colors as hexadecimal values, e.g. `#1E90FF`.\n- **context_note_instructions**: Instructions shown to people who add a context note to a post with this tag.\n\nThe tag's `name` cannot be changed. The response has the fields of an item in `GET /api/tags` plus every editable field, so callers can confirm the edit.",
      operationId: 'updateTag',
    },
  })
  .post('/api/tags/:id/moderators', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addTagModeratorParams,
    body: ApiModel.addTagModeratorBody,
    response: {
      201: ApiModel.addTagModeratorResponse201,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['tags'],
      summary: 'Add a tag moderator',
      description:
        'Make a user a moderator of a tag, with the same effects as adding them on the admin tag page: the tag moderator role, the trusted role, tag moderator newsletter emails, a confirmation email, and the tag marked as supported.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful change writes an admin API audit entry.\nReturns 422 if the user is already a moderator of the tag.',
      operationId: 'addTagModerator',
    },
  })
  .delete('/api/tags/:id/moderators', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeTagModeratorParams,
    body: ApiModel.removeTagModeratorBody,
    response: {
      200: ApiModel.removeTagModeratorResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['tags'],
      summary: 'Remove a tag moderator',
      description:
        "Remove a user's moderator role on a tag, with the same effects as removing them on the admin tag page.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful change writes an admin API audit entry.\nReturns 422 if the user is not a moderator of the tag.",
      operationId: 'removeTagModerator',
    },
  })
  .get('/api/trends', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTrendsQuery,
    response: { 200: ApiModel.getTrendsResponse200 },
    detail: {
      tags: ['trends'],
      summary: 'Trends',
      description:
        'Retrieve a list of active trends.\n\n### Trends Overview & Score Calculation:\n- Trends represent hot topics or semantic themes currently being heavily discussed in the community.\n- They are computed by clustering semantic concept embeddings of recently published articles.\n- The `score` reflects the volume and engagement (views, comments, reactions) of articles associated with the trend.\n- Returned trends are ordered by score and recency.\n- Publicly accessible without authentication.\n\nIt supports pagination, each page will contain 10 trends by default.',
      operationId: 'getTrends',
    },
  })
  .get('/api/trends/:trend_id_or_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTrendParams,
    response: { 200: ApiModel.getTrendResponse200, 404: t.Void() },
    detail: {
      tags: ['trends'],
      summary: 'A Trend',
      description:
        'Retrieve details of a single trend using either its numeric ID or unique slug.\n\n### Usage Guidance:\n- Useful for loading details of a trending topic (description, score, and slug details) to render header sections on trending tag or topic pages.',
      operationId: 'getTrend',
    },
  })
  .get('/api/trends/:trend_id_or_slug/articles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTrendArticlesParams,
    query: ApiModel.getTrendArticlesQuery,
    response: { 200: ApiModel.getTrendArticlesResponse200, 404: t.Void() },
    detail: {
      tags: ['trends'],
      summary: 'Articles in a Trend',
      description:
        "Retrieve a list of published articles belonging to a trend.\n\n### Article Ordering & Proximity:\n- Articles are mapped to trends based on their embedding distance to the trend's centroid.\n- Returned articles are ordered by proximity/similarity (distance) first (most relevant posts first), and then by overall article engagement score.\n- Supports pagination, each page will contain 10 articles by default.",
      operationId: 'getTrendArticles',
    },
  })
  .put('/api/users/:id/suspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.suspendUserParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Suspend a User',
      description:
        "Suspend a user's account.\n\n### Suspension Details:\n- The user associated with the API key must have an `admin` or `moderator` role.\n- Assigns the `suspended` role to the user, preventing them from posting new content (articles or comments) while suspended.\n- Existing content is not deleted.\n- Suspended users are not notified in the UI; if you want them to know, you must notify them explicitly.",
      operationId: 'suspendUser',
    },
  })
  .put('/api/users/:id/limited', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.limitUserParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Add limited role for a User',
      description:
        "Limit a user's account permissions.\n\n### Limited Details:\n- Requires `admin` or `moderator` privileges.\n- Assigns the `limited` role, which rate-limits notifications generated by their actions (such as publishing new posts or comments).\n- Does not restrict content creation or delete content.",
      operationId: 'limitUser',
    },
  })
  .delete('/api/users/:id/limited', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unLimitUserParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Remove limited for a User',
      description:
        'Remove the limited role, restoring the user to general privileges. Requires `admin` or `moderator` role.',
      operationId: 'unLimitUser',
    },
  })
  .put('/api/users/:id/spam', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.spamUserParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Add spam role for a User',
      description:
        'Flag a user as spammer.\n\n### Spam Role Details:\n- Requires `admin` or `moderator` privileges.\n- Stops the user from creating new posts or comments, acting as a shadowban or block on activity.\n- Existing content remains but is hidden from search/feeds.',
      operationId: 'spamUser',
    },
  })
  .delete('/api/users/:id/spam', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unSpamUserParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Remove spam role from a User',
      description:
        'Unflag a user as spammer, restoring general permissions. Requires `admin` or `moderator` role.',
      operationId: 'unSpamUser',
    },
  })
  .put('/api/users/:id/trusted', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.trustUserParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Add trusted role for a User',
      description:
        'Assign the trusted role to a user.\n\n### Trusted Role Details:\n- Requires `admin` or `moderator` privileges.\n- Trusted users gain privileges like casting flag votes on inappropriate content or participating in priority review queues.\n- Triggers a system notification and an email to the user.',
      operationId: 'trustUser',
    },
  })
  .delete('/api/users/:id/trusted', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unTrustUserParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Remove trusted role from a User',
      description:
        'Revoke the trusted role, returning the user to general status. Requires `admin` or `moderator` role.',
      operationId: 'unTrustUser',
    },
  })
  .put('/api/users/:id/base_subscriber', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addBaseSubscriberParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Add base_subscriber role for a User',
      description:
        'Assign the base_subscriber role to a user.\n\n### Base Subscriber Details:\n- Requires an admin role or the `super_moderator` role.\n- Uses the same path as granting "Base Subscriber" in the admin UI: adds the role, adds a note to the user, and sends the user the base subscriber email.\n- Idempotent: if the user already has the role, nothing changes (no note, no email) and the response is still 204.',
      operationId: 'addBaseSubscriber',
    },
  })
  .delete('/api/users/:id/base_subscriber', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeBaseSubscriberParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Remove base_subscriber role from a User',
      description:
        'Remove the base_subscriber role from a user. Other roles are not changed. Requires an admin role or the `super_moderator` role.',
      operationId: 'removeBaseSubscriber',
    },
  })
  .get('/api/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getUserMeResponse200, 401: t.Void(), 503: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'The authenticated user',
      description:
        'Returned only for delegated Bearer tokens, on any Bearer-capable endpoint, when the configured JWKS endpoint cannot be reached or returns an unusable key set and no cached keys remain. Invalid tokens are 401, never 503.',
      operationId: 'getUserMe',
    },
  })
  .get('/api/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUserParams,
    response: { 200: ApiModel.getUserResponse200 },
    detail: {
      tags: ['users'],
      summary: 'A User',
      description:
        "This endpoint allows the client to retrieve a single user, either by id or by the user's username.\n\n### Path Parameter Options:\n- **id**: Can be either the user's unique numerical ID (e.g. `123`) OR the user's string username (e.g. `ben`).\n- Note that the returned user object schema (`ExtendedUser`) includes extended profile statistics and social link details.",
      operationId: 'getUser',
    },
  })
  .get('/api/users/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchUsersQuery,
    response: { 200: 'ExtendedUser' },
    detail: {
      tags: ['users'],
      summary: 'Search for users',
      description:
        'Search for a user by email address.\n\n### Permissions & Context:\n- Requires administrative privileges (`api-key` of an administrator).\n- Used to verify account existence or map email addresses to platform usernames.',
      operationId: 'searchUsers',
    },
  })
  .put('/api/users/:id/unpublish', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unpublishUserParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users'],
      summary: "Unpublish a User's Articles and Comments",
      description:
        'This endpoint allows the client to unpublish all of the articles and comments created by a user.\n\n### Administrative Action:\n- Requires the authenticated user to be an Administrator.\n- This is a destructive administrative action that immediately unpublishes all posts/comments from public feeds.\n- Ideal for handling spam accounts or cleanup operations.',
      operationId: 'unpublishUser',
    },
  })
  .get('/api/admin/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAdminUsersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'List all users (Admin)',
      description:
        'Retrieve a list of all users registered on the platform.\n\n### Permissions & Filters:\n- Requires Super Admin privileges.\n- Allows filtering by exact `email` or `username`.\n- Returns paginated list of extended user objects containing email addresses, registration dates, roles, and administrative statuses.',
      operationId: 'getApiAdminUsers',
    },
  })
  .post('/api/admin/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserInviteParam',
    response: { 200: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'Invite a User',
      description:
        'Invite a new user to join the platform by email.\n\n### Super Admin Action:\n- Requires Super Admin privileges.\n- Triggers a system invitation flow and sends an invitation email containing a sign-up link.\n- Handy for invite-only platforms or private enterprise instances.',
      operationId: 'postAdminUsersCreate',
    },
  })
  .get('/api/admin/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAdminUsersByUser_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'Get user detail (Admin)',
      description:
        'Retrieve details of a single user by numerical ID.\n\n### Super Admin Action:\n- Requires Super Admin privileges.\n- Includes administrative settings, audit notes, email newsletter preferences, and OAuth login identity states.',
      operationId: 'getApiAdminUsersByUser_id',
    },
  })
  .patch('/api/admin/users/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiAdminUsersByUser_idParams,
    body: ApiModel.patchApiAdminUsersByUser_idBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'Update user profile (Admin)',
      description:
        "Update a user's public profile fields (name, location, bio summary, website) on their behalf. Requires Super Admin credentials.",
      operationId: 'patchApiAdminUsersByUser_id',
    },
  })
  .put('/api/admin/users/:user_id/email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiAdminUsersByUser_idEmailParams,
    body: ApiModel.putApiAdminUsersByUser_idEmailBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'Update user email (Admin)',
      description:
        "Update a user's primary registration email address. Requires Super Admin credentials.",
      operationId: 'putApiAdminUsersByUser_idEmail',
    },
  })
  .put('/api/admin/users/:user_id/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiAdminUsersByUser_idStatusParams,
    body: ApiModel.putApiAdminUsersByUser_idStatusBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'Update user moderation status (Admin)',
      description:
        "Manually update a user's moderation status.\n\n### Status Details:\n- **status**: Allowed target states (e.g. `active`, `suspended`, `banned`).\n- **note**: Required reason text recorded in the user's moderation log audit history.\n- Requires Super Admin privileges.",
      operationId: 'putApiAdminUsersByUser_idStatus',
    },
  })
  .put('/api/admin/users/:user_id/notification_settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiAdminUsersByUser_idNotification_settingsParams,
    body: ApiModel.putApiAdminUsersByUser_idNotification_settingsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'Update user notification settings (Admin)',
      description:
        "Update a user's email notification preferences (e.g., unsubscribing them from the system newsletter or the periodic digest). Any subset of the listed properties may be supplied; at least one is required. Requires Super Admin credentials.",
      operationId: 'putApiAdminUsersByUser_idNotification_settings',
    },
  })
  .post('/api/admin/users/:user_id/merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiAdminUsersByUser_idMergeParams,
    body: ApiModel.postApiAdminUsersByUser_idMergeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'Merge user into another (Admin)',
      description:
        'Merge a duplicate user account into a target main account.\n\n### Account Merging Behavior:\n- Transfers all comments, articles, reactions, and follows to the target user (`merge_user_id`).\n- Deletes/destroys the source user account in the background once its content has been transferred, so it may still exist briefly after this request returns.\n- High risk! Action is permanent and irreversible.\n- Requires Super Admin credentials.',
      operationId: 'postApiAdminUsersByUser_idMerge',
    },
  })
  .get('/api/admin/users/:user_id/notes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAdminUsersByUser_idNotesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'List notes for a user (Admin)',
      description:
        'Retrieve all moderator/administrator audit log notes appended to a user. Requires Super Admin credentials.',
      operationId: 'getApiAdminUsersByUser_idNotes',
    },
  })
  .post('/api/admin/users/:user_id/notes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiAdminUsersByUser_idNotesParams,
    body: ApiModel.postApiAdminUsersByUser_idNotesBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'Add a note to a user (Admin)',
      description:
        'Add a new moderation/audit note to a user.\n\n### Audit Logging Guidelines:\n- **content**: Plaintext description of behavior, infraction, or actions taken.\n- **reason**: Categorized classification (e.g. `spam`, `abuse`, `harassment`, `administrative`).\n- Requires Super Admin credentials.',
      operationId: 'postApiAdminUsersByUser_idNotes',
    },
  })
  .get('/api/admin/users/:user_id/identities', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAdminUsersByUser_idIdentitiesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'List identities for a user (Admin)',
      description:
        'Retrieve all linked OAuth identities (e.g., GitHub, Twitter, Apple) for a user. Requires Super Admin credentials.',
      operationId: 'getApiAdminUsersByUser_idIdentities',
    },
  })
  .post('/api/admin/users/:user_id/identities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiAdminUsersByUser_idIdentitiesParams,
    body: ApiModel.postApiAdminUsersByUser_idIdentitiesBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'Link an identity to a user (Admin)',
      description:
        "Manually link an OAuth provider identity to a user. Requires Super Admin credentials.\n\n### Identity Binding:\n- **provider**: The login provider name (e.g. `github`, `twitter`).\n- **uid**: The provider's unique user identifier.\n- **username**: The user's username on the provider's service.",
      operationId: 'postApiAdminUsersByUser_idIdentities',
    },
  })
  .delete('/api/admin/users/:user_id/identities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiAdminUsersByUser_idIdentitiesByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'Unlink an identity from a user (Admin)',
      description:
        'Unlink a specific OAuth login provider identity from a user by identity ID. Requires Super Admin credentials.',
      operationId: 'deleteApiAdminUsersByUser_idIdentitiesById',
    },
  })
  .post('/api/admin/users/identities/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiAdminUsersIdentitiesBulkBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['users', 'admin'],
      summary: 'Bulk link identities (Admin)',
      description:
        'Bulk link OAuth identities across multiple users (up to 1,000 entries per request). Entries with a blank, NUL-containing, or > 2,000-byte uid are reported per-entry with status "invalid" without aborting the rest of the batch. Requires Super Admin credentials.',
      operationId: 'postApiAdminUsersIdentitiesBulk',
    },
  })
  .get('/api/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.videosQuery,
    response: { 200: ApiModel.videosResponse200 },
    detail: {
      tags: ['videos', 'articles'],
      summary: 'Articles with a video',
      description:
        'Retrieve a list of articles that contain uploaded videos.\n\n### Videos Overview:\n- Bypasses authentication (can be accessed publicly).\n- Returns articles that are published and include a video asset.\n- Articles are ordered by descending popularity (views, watch time, and reactions).\n- By default, returns 24 video articles per page.',
      operationId: 'videos',
    },
  })
