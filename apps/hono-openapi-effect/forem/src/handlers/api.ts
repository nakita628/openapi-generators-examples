import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ImageUrlSchema,
  ArticleIndexSchema,
  VideoArticleSchema,
  ArticleSchema,
  OrganizationSchema,
  FollowedTagSchema,
  TagSchema,
  ExtendedTagSchema,
  PageSchema,
  PodcastEpisodeIndexSchema,
  UserSchema,
  ExtendedUserSchema,
  CommentSchema,
  UserInviteParamSchema,
  BillboardSchema,
  BillboardCampaignSchema,
  SegmentSchema,
  SegmentUserIdsSchema,
  AgentSessionIndexSchema,
  AgentSessionShowSchema,
  SurveySchema,
  SurveyWithPollsSchema,
  SurveyInputSchema,
  PollVoteSchema,
  PollTextResponseSchema,
  TrendSchema,
  ConceptSchema,
  RequestRedirectSchema,
  BadgeSchema,
  BadgeAchievementSchema,
  RecommendedArticlesListSchema,
  SubforemSchema,
  EventMembershipSchema,
  EventMembershipInputSchema,
  EventMembershipsResponseSchema,
  EventSchema,
  EventInputSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/agent_sessions',
    describeRoute({
      summary: "list the authenticated user's agent sessions",
      tags: ['agent_sessions'],
      description:
        "Retrieve a list of the authenticated user's agent sessions.\n\n### Agent Sessions Overview:\n- Agent sessions represent coding conversation transcripts uploaded from CLI tools (like Claude Code).\n- Used by the developer portal to render interactive walkthroughs or session summaries.\n- Requires authentication.",
      operationId: 'getAgentSessions',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AgentSessionIndexSchema))),
            },
          },
        },
        '401': { description: 'unauthorized' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/agent_sessions',
    describeRoute({
      summary: 'upload a new agent session',
      tags: ['agent_sessions'],
      description:
        'Upload a new agent session.\n\n### S3 Upload Workflow:\n1. Call the S3 presign endpoint to obtain a direct upload URL for the raw session transcript file.\n2. Upload the raw transcript to S3 with a PUT to `presigned_url`, sending exactly the returned `headers`.\n3. Send a POST request to this endpoint with the S3 key (`s3_key`) and the pre-parsed, curated JSON payload (`curated_data`).',
      operationId: 'createAgentSession',
      responses: {
        '201': {
          description: 'created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentSessionIndexSchema)),
            },
          },
        },
        '401': { description: 'unauthorized' },
        '422': { description: 'unprocessable' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Title for the session (auto-generated if omitted)',
            }),
          ),
          curated_data: Schema.String.annotate({
            description: 'JSON string of curated session data with messages array and metadata.',
          }),
          s3_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'S3 object key from presign endpoint (optional).',
            }),
          ),
          tool_name: Schema.optionalKey(
            Schema.Literals([
              'antigravity_cli',
              'claude_code',
              'codex',
              'gemini_cli',
              'github_copilot',
              'opencode',
              'pi',
            ]).annotate({
              description: 'Tool that produced the session (e.g. claude_code, codex).',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/agent_sessions/:id',
    describeRoute({
      summary: 'show details for an agent session',
      tags: ['agent_sessions'],
      description:
        'Retrieve details for a single agent session by unique slug or ID.\n\n### Integration Tip:\n- Returns the complete session structure including parsed message logs, token counts, slices, and tool execution metadata.',
      operationId: 'getAgentSessionById',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentSessionShowSchema)),
            },
          },
        },
        '401': { description: 'unauthorized' },
        '404': { description: 'not found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/agent_sessions/presign',
    describeRoute({
      summary: 'request a presigned URL to upload raw session transcript to S3',
      tags: ['agent_sessions'],
      description:
        'Generate an S3 presigned PUT URL and object key for uploading raw session transcripts directly to S3.\n\n### Upload Rules:\n- Declare the exact size of the file in bytes as `content_length`. The maximum is 10485760 bytes (10MB), the same limit applied to curated session data.\n- PUT the file to `presigned_url` within 15 minutes, sending exactly the returned `headers`. The size is part of the signature, so S3 rejects a body of any other length.\n- Rate limited per user to a configurable number of URLs per configurable window (by default 20 per hour), counted whether or not a session is later created. Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable uploads.',
      operationId: 'presignAgentSession',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    s3_key: Schema.String,
                    presigned_url: Schema.String,
                    headers: Schema.Struct({
                      'Content-Type': Schema.String,
                      'Content-Length': Schema.String,
                      'x-amz-acl': Schema.String,
                    }).annotate({
                      description:
                        'Headers to send with the PUT to presigned_url. Each is part of the signature.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'unauthorized' },
        '422': { description: 'missing or too large content_length' },
        '429': { description: 'too many requests' },
        '503': { description: 'service unavailable' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content_length: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10485760),
          ).annotate({ description: 'Exact size of the raw transcript in bytes.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/agent_sessions/:id/raw_url',
    describeRoute({
      summary: 'request a presigned S3 GET URL to download the raw session transcript',
      tags: ['agent_sessions'],
      description:
        'Retrieve a temporary presigned GET URL to download the original raw transcript file from S3.',
      operationId: 'getAgentSessionRawUrl',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ raw_url: Schema.String })),
              ),
            },
          },
        },
        '401': { description: 'unauthorized' },
        '404': { description: 'not found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/analytics/totals',
    describeRoute({
      summary: 'Retrieve analytics totals',
      tags: ['analytics'],
      description:
        "Retrieve aggregated lifetime stats (views, reactions, comments) for articles.\n\n### Scope Control:\n- Specify `article_id` to query a single post's metrics.\n- Specify `organization_id` to retrieve metrics across all articles owned by the target organization.",
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          organization_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/analytics/historical',
    describeRoute({
      summary: 'Retrieve historical analytics',
      tags: ['analytics'],
      description:
        'Retrieve historical analytics data graphed over a time range.\n\n### Time Range Formats:\n- **start**: Start date (e.g. `2024-01-01`). Required.\n- **end**: End date (e.g. `2024-01-31`). Defaults to current date if omitted.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.optionalKey(Schema.String),
          article_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          organization_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/analytics/past_day',
    describeRoute({
      summary: 'Retrieve analytics for the past day',
      tags: ['analytics'],
      description:
        'Retrieve real-time hourly analytics statistics for the last 24 hours. Used for live graphs.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          organization_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/analytics/referrers',
    describeRoute({
      summary: 'Retrieve referrer analytics',
      tags: ['analytics'],
      description:
        'Retrieve traffic referring domains and URL source tracking metrics for articles.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          article_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          organization_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/analytics/top_contributors',
    describeRoute({
      summary: 'Retrieve top contributors analytics',
      tags: ['analytics'],
      description: 'Retrieve top organization contributors ordered by article engagement scores.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          article_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          organization_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/analytics/follower_engagement',
    describeRoute({
      summary: 'Retrieve follower engagement analytics',
      tags: ['analytics'],
      description: 'Retrieve stats detailing new follower growth and engagement over time.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/analytics/dashboard',
    describeRoute({
      summary: 'Retrieve dashboard analytics bundle',
      tags: ['analytics'],
      description:
        'Retrieve a complete bundled metrics package (totals, history, top posts) for rendering dashboard landing pages.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          article_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          organization_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/analytics/heatmap',
    describeRoute({
      summary: 'Retrieve heatmap activity',
      tags: ['analytics'],
      description:
        'Retrieve user activity heatmap metrics (commits, posts, reactions) grouped by weekdays and hours.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ end: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles',
    describeRoute({
      summary: 'Published articles',
      security: [],
      tags: ['articles'],
      description:
        'This endpoint allows the client to retrieve a list of articles.\n\n"Articles" are all the posts that users create on DEV/Forem that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but are referred to as articles within the code.\n\nBy default it will return featured, published articles ordered by descending popularity.\n\nIt supports pagination, each page will contain `30` articles by default.\n\n### Query Parameter Usage Tips:\n- **Filtering by Tags**:\n  - Use `tag` to filter articles containing a single exact tag (e.g. `tag=discuss`).\n  - Use `tags` to retrieve articles containing *any* of the comma-separated list of tags (e.g. `tags=javascript,css`).\n  - Use `tags_exclude` to filter out articles containing any of the comma-separated list of tags (e.g. `tags_exclude=node,java`).\n- **Filtering by User / Organization**:\n  - Use `username` to retrieve articles belonging to a specific User or Organization. Articles are returned in reverse chronological publication order.\n- **State Options**:\n  - Use `state=fresh` to fetch fresh articles.\n  - Use `state=rising` to fetch rising/trending articles.\n  - Combine `state=all` with `username` to fetch up to `1000` articles (both published and unpublished) from that user/organization in a single page.\n- **Top / Popularity**:\n  - Use `top=N` to return the most popular articles published in the last `N` days (e.g. `top=7` for top articles of the week, `top=30` for top of the month). This parameter can be combined with `tag` to find top articles in a specific niche.\n- **Collections**:\n  - Use `collection_id` to retrieve articles belonging to a specific collection/series, sorted chronologically.\n- **Pagination Limits**:\n  - Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`. Provide a valid `api-key` header to paginate deeper.',
      operationId: 'getArticles',
      responses: {
        '200': {
          description: 'A List of Articles',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          tag: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          tags_exclude: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Literals(['fresh', 'rising', 'all'])),
          top: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(730),
              ),
          ),
          collection_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/articles',
    describeRoute({
      summary: 'Publish article',
      tags: ['articles'],
      description:
        "This endpoint allows the client to create a new article.\n\n\"Articles\" are all the posts that users create on DEV/Forem that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but are referred to as articles within the code.\n\n### Body Parameter Tips:\n- **title**: A compelling and descriptive title for the article.\n- **body_markdown**: The main text of the article in Markdown format. You can use standard Markdown as well as Forem-specific Liquid tags (e.g., `{% embed ... %}`). You can also include YAML front matter at the very beginning of the markdown to specify metadata such as tags, series, and cover image.\n- **published**: Set to `true` to immediately publish the article and make it visible in feeds. Set to `false` (default) to save it as a draft.\n- **tags**: An array of up to 4 tag strings, e.g. `['ruby', 'rails']`. Tags help categorize your post and improve discoverability.\n- **series**: Group articles together by specifying a series name. If the series does not exist, it will be created.\n- **main_image**: Absolute URL of the cover image for the article. Use `POST /api/images` to upload an image, or `POST /api/images/generate` to generate one, and get back a URL to use here or in `body_markdown`.\n- **canonical_url**: If this post was originally published elsewhere, specify the canonical URL to maintain SEO integrity.\n- **description**: A short summary of the article used for previews and SEO meta description.\n- **ai_disclosure_level**: AI tooling usage disclosure (`not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`). Omitting it records `not_disclosed`; an unrecognized value returns `422`. Ignored when the Forem has AI disclosure turned off.",
      operationId: 'createArticle',
      responses: {
        '201': { description: 'An Article' },
        '401': { description: 'Unauthorized' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ArticleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/search',
    describeRoute({
      summary: 'Search for articles',
      security: [],
      tags: ['articles'],
      description:
        'This endpoint allows the client to search for articles.\n\n### Search Guidance:\n- **q**: The search query term. Matches against article titles, tags, and body content.\n- **top**: Restricts search results to articles published within the last `N` days.\n- **page** & **per_page**: Standard pagination support. Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`; provide a valid `api-key` header to paginate deeper.',
      operationId: 'searchArticles',
      responses: {
        '200': {
          description: 'A List of Articles',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          top: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(730),
              ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/latest',
    describeRoute({
      summary: 'Published articles sorted by published date',
      security: [],
      tags: ['articles'],
      description:
        'This endpoint allows the client to retrieve a list of articles ordered strictly by descending publication date.\n\n### Usage Tips:\n- Bypasses all Forem/DEV feed personalization and popularity algorithms.\n- Ideal for building RSS feeds, chronological timelines, or "latest posts" widgets.\n- Supports standard `page` and `per_page` query parameters. Unauthenticated requests are limited to `page <= 1000` and a maximum pagination offset (`(page - 1) * per_page`) of `30000`; provide a valid `api-key` header to paginate deeper.',
      operationId: 'getLatestArticles',
      responses: {
        '200': {
          description: 'A List of Articles',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/:id',
    describeRoute({
      summary: 'Published article by id',
      security: [],
      tags: ['articles'],
      description:
        'This endpoint allows the client to retrieve a single published article given its unique numerical `id`.\n\n### Integration Tip:\n- Returns the complete serialized article object including its HTML/markdown representation, tags, and author profile details.\n- To retrieve an article using its URL path structure instead of its numeric ID, use the `/api/articles/{username}/{slug}` endpoint.',
      operationId: 'getArticleById',
      responses: {
        '200': {
          description: 'An Article',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '404': { description: 'Article Not Found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/articles/:id',
    describeRoute({
      summary: 'Update an article by id',
      tags: ['articles'],
      description:
        "This endpoint allows the client to update an existing article by its unique numerical `id`.\n\n### Authorization Constraints:\n- The API key provided must belong to the author of the article, an admin of the article's organization, or a site admin.\n- Edits by anyone other than the author are recorded in the audit log.\n- Returns `404` if the article does not exist or the API key's user may not edit it.\n- Supports updating individual fields such as `title`, `body_markdown`, `published`, `tags`, `ai_disclosure_level`, etc.\n- An unrecognized `ai_disclosure_level` returns `422` (allowed: `not_disclosed`, `no_ai`, `some_ai`, `fully_autonomous`).\n- Setting `published: false` on an already published article will revert it to draft status.",
      operationId: 'updateArticle',
      responses: {
        '200': { description: 'An Article' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Article Not Found' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ArticleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/:username/:slug',
    describeRoute({
      summary: 'Published article by path',
      security: [],
      tags: ['articles'],
      description:
        'This endpoint allows the client to retrieve a single published article given its `username` and `slug` (the URL-friendly path identifier).\n\n### Usage Tip:\n- Handy for resolving absolute Forem/DEV article URLs (e.g., `https://dev.to/username/slug`) into their corresponding API data models.',
      operationId: 'getArticleByPath',
      responses: {
        '200': {
          description: 'An Article',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '404': { description: 'Article Not Found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me',
    describeRoute({
      summary: "User's articles",
      tags: ['articles', 'users'],
      description:
        'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserArticles',
      responses: {
        '200': {
          description: "A List of the authenticated user's Articles",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me/published',
    describeRoute({
      summary: "User's published articles",
      tags: ['articles', 'users'],
      description:
        'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserPublishedArticles',
      responses: {
        '200': {
          description: "A List of the authenticated user's Articles",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me/unpublished',
    describeRoute({
      summary: "User's unpublished articles",
      tags: ['articles', 'users'],
      description:
        'This endpoint allows the client to retrieve a list of unpublished articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nUnpublished articles will be in reverse chronological creation order.\n\nIt will return unpublished articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserUnpublishedArticles',
      responses: {
        '200': {
          description: "A List of the authenticated user's Articles",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me/all',
    describeRoute({
      summary: "User's all articles",
      tags: ['articles', 'users'],
      description:
        'This endpoint allows the client to retrieve a list of all articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nIt will return both published and unpublished articles with pagination.\n\nUnpublished articles will be at the top of the list in reverse chronological creation order. Published articles will follow in reverse chronological publication order.\n\nBy default a page will contain 30 articles.',
      operationId: 'getUserAllArticles',
      responses: {
        '200': {
          description: "A List of the authenticated user's Articles",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/articles/:id/unpublish',
    describeRoute({
      summary: 'Unpublish an article',
      tags: ['articles'],
      description:
        "This endpoint allows the client to unpublish an article.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThe article will be unpublished and will no longer be visible to the public. It will remain\nin the database and will set back to draft status on the author's posts dashboard. Any\nnotifications associated with the article will be deleted. Any comments on the article\nwill remain.",
      operationId: 'unpublishArticle',
      responses: {
        '204': { description: 'Article successfully unpublished' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Article Not Found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ note: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/semantic_search',
    describeRoute({
      summary: 'Perform a semantic fuzzy search on articles',
      tags: ['articles'],
      description:
        "Allows authenticated clients to search articles using Forem's hybrid lexical (Algolia/database) and semantic embeddings search pipeline, with optional Jev shortlist re-ranking.",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      title: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      cover_image: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      slug: Schema.optionalKey(Schema.String),
                      path: Schema.optionalKey(Schema.String),
                      url: Schema.optionalKey(Schema.String),
                      comments_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      public_reactions_count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()),
                      ),
                      published_at: Schema.optionalKey(Schema.String),
                      distance: Schema.optionalKey(Schema.Number),
                      similarity: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': { description: 'bad request' },
        '401': { description: 'unauthorized' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          threshold: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/articles/preview',
    describeRoute({
      summary: 'Preview an article',
      tags: ['articles'],
      description:
        "This endpoint allows the client to preview an article's rendered HTML and parsed front matter without saving it to the database.",
      operationId: 'previewArticle',
      responses: {
        '200': {
          description: 'Rendered Article Preview',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    processed_html: Schema.optionalKey(Schema.String),
                    body_html: Schema.optionalKey(Schema.String),
                    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                    cover_image: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    reading_time_minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    ai_disclosure_level: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ArticleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/segments',
    describeRoute({
      summary: 'Manually managed audience segments',
      tags: ['segments'],
      description:
        'Retrieve a list of manually managed audience segments.\n\n### Audience Segments Overview:\n- Audience Segments are cohorts of users grouped together for targeting announcements, features, or promotional campaign banners (Billboards).\n- This endpoint lists manual cohorts created and maintained by site administrators.\n- Requires administrator privileges.\n\nThe endpoint supports pagination, and each page will contain `30` segments by default.',
      operationId: 'getSegments',
      responses: {
        '200': {
          description: 'A List of manually managed audience segments',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SegmentSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/segments',
    describeRoute({
      summary: 'Create a manually managed audience segment',
      tags: ['segments'],
      description:
        'Create a new manually managed audience segment.\n\n### Usage Guidance:\n- Used by administrators to define a new target cohort group.\n- Users can be added or removed in bulk later via segment member endpoints.',
      operationId: 'createSegment',
      responses: {
        '201': { description: 'A manually managed audience segment' },
        '401': { description: 'Unauthorized' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/segments/:id',
    describeRoute({
      summary: 'A manually managed audience segment',
      tags: ['segments'],
      description:
        'Retrieve details of a single manually-managed audience segment specified by ID.\n\n### Integration Tip:\n- Includes segment type (`manual`), configuration, and metadata.\n- Automatic/system-generated segments cannot be queried or updated via this endpoint.',
      operationId: 'getSegment',
      responses: {
        '200': {
          description: 'The audience segment',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Audience Segment Not Found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/segments/:id',
    describeRoute({
      summary: 'Delete a manually managed audience segment',
      tags: ['segments'],
      description:
        'Delete an audience segment specified by ID.\n\n### Constraints:\n- Audience segments cannot be deleted if they are currently assigned to any active or pending Billboards.',
      operationId: 'deleteSegment',
      responses: {
        '200': { description: 'The deleted audience segment' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Audience Segment Not Found' },
        '409': { description: 'Audience segment could not be deleted' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/segments/:id/users',
    describeRoute({
      summary: 'Users in a manually managed audience segment',
      tags: ['segments'],
      description:
        'Retrieve a paginated list of users enrolled in the specified manual audience segment.\n\n### Pagination Guidance:\n- Supports standard `page` and `per_page` controls, returning 30 users per page by default.',
      operationId: 'getUsersInSegment',
      responses: {
        '200': {
          description: 'A List of users in the audience segment',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Audience Segment Not Found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/segments/:id/add_users',
    describeRoute({
      summary: 'Add users to a manually managed audience segment',
      tags: ['segments'],
      description:
        'Add users in bulk to the specified manual audience segment.\n\n### Bulk Update Behavior:\n- Accepts a JSON array of `user_ids` in the request body.\n- Returns a list of successes and failures. Successful additions include users already present in the segment.',
      operationId: 'addUsersToSegment',
      responses: {
        '200': { description: 'Result of adding the users to the segment.' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Audience Segment Not Found' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SegmentUserIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/segments/:id/remove_users',
    describeRoute({
      summary: 'Remove users from a manually managed audience segment',
      tags: ['segments'],
      description:
        'Remove users in bulk from the specified manual audience segment.\n\n### Bulk Update Behavior:\n- Accepts a JSON array of `user_ids` in the request body.\n- Returns successes (users successfully removed) and failures (users who were not members of the segment).',
      operationId: 'removeUsersFromSegment',
      responses: {
        '200': { description: 'Result of removing the users to the segment.' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Audience Segment Not Found' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SegmentUserIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/badge_achievements',
    describeRoute({
      summary: 'Retrieve all badge achievements',
      tags: ['badge_achievements'],
      description:
        'Retrieve a list of all badge achievements (awarded badges) in the system. Requires administrator privileges.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BadgeAchievementSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/badge_achievements',
    describeRoute({
      summary: 'Create a badge achievement',
      tags: ['badge_achievements'],
      description:
        'Award a badge to a user. Requires administrator privileges.  Successful writes log `api_badge_achievement_create` with the actor and target ids in the admin API audit log.\n\n### Integration Tips:\n- **user_id**: The numeric ID of the user receiving the badge.\n- **badge_id**: The numeric ID of the badge being awarded.\n- **rewarding_context_message_markdown**: Optional personalized message shown in the notification or profile feed to explain why the user was awarded the badge.\n- **metadata**: Optional key/value data stored with the achievement for context.\n- If the badge cannot be awarded more than once and the user already holds it, the request is rejected with `409 Conflict`, and the conflicting `achievement_id` is included in the response. A `422` is returned for other request errors.',
      responses: {
        '201': {
          description: 'created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadgeAchievementSchema)),
            },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(Schema.String),
                    achievement_id: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'ID of the conflicting achievement awarding the badge to the user.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '422': { description: 'unprocessable' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          badge_achievement: Schema.optionalKey(
            Schema.Struct({
              user_id: Schema.Number.check(Schema.isInt()),
              badge_id: Schema.Number.check(Schema.isInt()),
              rewarding_context_message_markdown: Schema.optionalKey(Schema.String),
              include_default_description: Schema.optionalKey(Schema.Boolean),
              metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/badge_achievements/:id',
    describeRoute({
      summary: "Retrieve a badge achievement's details",
      tags: ['badge_achievements'],
      description: 'Retrieve details of a specific badge award/achievement by ID.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadgeAchievementSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/badge_achievements/:id',
    describeRoute({
      summary: 'Delete a badge achievement',
      tags: ['badge_achievements'],
      description:
        'Revoke a badge award by deleting the badge achievement. Requires administrator privileges.  Successful writes log `api_badge_achievement_destroy` with the actor and target ids in the admin API audit log.',
      responses: { '204': { description: 'no content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/badges',
    describeRoute({
      summary: 'Retrieve all badges',
      tags: ['badges'],
      description:
        'Retrieve a list of all badges available on the platform.\n\n### Badges Overview:\n- Badges recognize achievements (e.g., "Top Writer", "Beloved Community Member", or anniversary milestones).\n- Publicly visible on user profiles.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BadgeSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/badges',
    describeRoute({
      summary: 'Create a badge',
      tags: ['badges'],
      description:
        'Create a new badge. Requires administrator privileges.  Successful writes log `api_badge_create` with the actor and target ids in the admin API audit log.\n\n### Body Parameter Guidelines:\n- **title**: Unique name for the badge.\n- **description**: Text explanation of the achievement.\n- **remote_badge_image_url**: Public URL to an image asset (PNG, GIF, or SVG) representing the badge icon.\n- **allow_multiple_awards**: Set to `true` if a user can earn the same badge multiple times (e.g. weekly challenges).',
      responses: {
        '201': {
          description: 'created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadgeSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          badge: Schema.optionalKey(
            Schema.Struct({
              title: Schema.String,
              description: Schema.String,
              remote_badge_image_url: Schema.String,
              credits_awarded: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              allow_multiple_awards: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/badges/:id',
    describeRoute({
      summary: "Retrieve a badge's details",
      tags: ['badges'],
      description: 'Retrieve details of a single badge by unique numeric ID.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadgeSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/badges/:id',
    describeRoute({
      summary: 'Delete a badge',
      tags: ['badges'],
      description:
        'Delete a badge configuration from the system by ID. Requires administrator privileges.  Successful writes log `api_badge_destroy` with the actor and target ids in the admin API audit log.',
      responses: { '204': { description: 'no content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/badges/:id',
    describeRoute({
      summary: 'Update a badge',
      tags: ['badges'],
      description:
        'Update badge details (title, description, credits awarded, etc.) by unique ID. Requires administrator privileges.  Successful writes log `api_badge_update` with the actor and target ids in the admin API audit log.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadgeSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          badge: Schema.optionalKey(
            Schema.Struct({
              title: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
              credits_awarded: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              allow_multiple_awards: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/billboard_campaigns',
    describeRoute({
      summary: 'Billboard campaigns',
      tags: ['billboard_campaigns'],
      description:
        'Retrieve a paginated list of billboard campaigns. Requires Billboard admin privileges.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BillboardCampaignSchema))),
            },
          },
        },
        '401': { description: 'unauthorized' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/billboard_campaigns',
    describeRoute({
      summary: 'Create a billboard campaign',
      tags: ['billboard_campaigns'],
      description:
        'Create a billboard campaign to group billboards under shared delivery caps, an optional end date,\n        and an automated `ideal_daily_impressions` titration target.',
      responses: {
        '201': {
          description: 'A billboard campaign',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillboardCampaignSchema)),
            },
          },
        },
        '401': { description: 'unauthorized' },
        '422': { description: 'unprocessable' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BillboardCampaignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/billboard_campaigns/:id',
    describeRoute({
      summary: 'A billboard campaign',
      tags: ['billboard_campaigns'],
      description:
        'Retrieve a single billboard campaign by ID. Requires Billboard admin privileges.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillboardCampaignSchema)),
            },
          },
        },
        '401': { description: 'unauthorized' },
        '404': { description: 'not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/billboard_campaigns/:id',
    describeRoute({
      summary: 'Update a billboard campaign',
      tags: ['billboard_campaigns'],
      description:
        "Update a billboard campaign's name, caps, end date, or `ideal_daily_impressions` titration target.\n        Modifying a campaign that governs an approved or Event-owned billboard requires the `modify_approved`\n        Billboard sub-permission. Saving an already-expired `expires_at` or a cap already reached by the\n        campaign's billboards immediately unapproves all approved member billboards and purges affected caches.",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BillboardCampaignSchema)),
            },
          },
        },
        '401': { description: 'unauthorized' },
        '403': { description: 'missing sub-permissions' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BillboardCampaignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/billboards',
    describeRoute({
      summary: 'Billboards',
      tags: ['billboards'],
      description:
        'Retrieve a list of all billboards configured in the system.\n\n        ### Billboards Overview:\n        - Billboards are custom promotional ads, notification banners, or call-to-actions shown on the Forem website.\n        - Requires administrative privileges.\n        - Returned objects include layout code, scheduling parameters, geo-targeting configurations, and custom target audience segment associations.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(BillboardSchema))),
            },
          },
        },
        '401': { description: 'unauthorized' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/billboards',
    describeRoute({
      summary: 'Create a billboard',
      tags: ['billboards'],
      description:
        'Create a new billboard.  Successful writes log `api_billboard_create` with the actor and target ids in the admin API audit log.\n\n        ### Parameter Options & Tips:\n        - **body_markdown**: The HTML/Markdown advertisement copy.\n        - **placement_area**: Target region in layouts (e.g. `post_comments` below comments, `sidebar` in sidebars, `home_feed` between posts).\n        - **display_to**: Cohort target rules (e.g. `all` for everyone, `logged_in`, `guests`, or customized segments).\n        - **target_geolocations**: Comma-separated ISO codes for country/region targeting.\n        - **approved** & **published**: Set to `true` to activate billboard rotation instantly.\n\n        ### Restricted Billboard admins:\n        A Billboard admin whose grant has restricted sub-permissions gets a 403 naming what is missing when the\n        request would approve or publish a billboard without the `approve` or `publish` sub-permission.',
      responses: {
        '201': {
          description: 'A billboard',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '401': { description: 'unauthorized' },
        '403': { description: 'missing sub-permissions' },
        '422': { description: 'unprocessable' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/billboards/:id',
    describeRoute({
      summary: 'A billboard (by id)',
      tags: ['billboards'],
      description:
        'Retrieve full configurations of a single billboard by ID. Requires admin credentials.',
      responses: {
        '200': { description: 'successful' },
        '401': { description: 'unauthorized' },
        '404': { description: 'Unknown Billboard ID' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/billboards/:id',
    describeRoute({
      summary: 'Update a billboard by ID',
      tags: ['billboards'],
      description:
        "Update an existing billboard's configurations.  Successful writes log `api_billboard_update` with the actor and target ids in the admin API audit log.\n\n        ### Integration Guidance:\n        - Allows changing placement area, geolocations, target segments, or text copy.\n        - Updating an active billboard takes effect instantly in the layout delivery cache.\n\n        ### Restricted Billboard admins:\n        A Billboard admin whose grant has restricted sub-permissions gets a 403 naming what is missing when the\n        update would approve or publish the billboard, or change one that is already approved, without the\n        matching sub-permission (`approve`, `publish` or `modify_approved`). Unpublishing or unapproving a\n        billboard never needs a sub-permission.",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '401': { description: 'unauthorized' },
        '403': { description: 'missing sub-permissions' },
        '404': { description: 'not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/billboards/:id/unpublish',
    describeRoute({
      summary: 'Unpublish a billboard',
      tags: ['billboards'],
      description:
        'Remove a billboard from active rotation by unpublishing it.  Successful writes log `api_billboard_unpublish` with the actor and target ids in the admin API audit log.\n\n        ### Usage:\n        - Instantly disables display across all pages while keeping the configuration stored in the database for later reactivations or historical reporting.',
      responses: {
        '204': { description: 'no content' },
        '401': { description: 'unauthorized' },
        '404': { description: 'not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/billboards/preview',
    describeRoute({
      summary: 'Preview a billboard',
      tags: ['billboards'],
      description:
        "Render a billboard's Markdown/HTML copy into `processed_html` and `minimized_processed_html` without saving it.",
      operationId: 'previewBillboard',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    processed_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    minimized_processed_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'unauthorized' },
        '422': { description: 'unprocessable' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text (in markdown or raw HTML) of the ad' }),
          ),
          minimized_body_markdown: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional minimized markdown copy',
            }),
          ),
          placement_area: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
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
              ]),
            ),
          ),
          render_mode: Schema.Literals(['forem_markdown', 'raw']).pipe(
            Schema.withDecodingDefault(Effect.succeed('forem_markdown')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments',
    describeRoute({
      summary: 'Comments',
      security: [],
      tags: ['comments'],
      description:
        'This endpoint allows the client to retrieve all comments belonging to an article or podcast episode as threaded conversations.\n\n### Threaded Structure & Pagination Tips:\n- **Threaded Format**: Comments are returned as a tree structure (nested arrays of replies). Each top-level comment contains its nested child comments recursively.\n- **Query Constraints**: You must provide either `a_id` (Article ID) OR `p_id` (Podcast Episode ID) to fetch comments. Specifying both is not supported.\n- **Pagination**: When paginating, the `page` parameter filters the *top-level* comments only. All replies to those top-level comments are returned nested inline, regardless of page index.\n- If the `page` parameter is omitted, the response returns the full comment tree in a single payload.',
      operationId: 'getCommentsByArticleId',
      responses: {
        '200': {
          description: 'A List of Comments',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CommentSchema))),
            },
          },
        },
        '404': { description: 'Resource Not Found' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          a_id: Schema.optionalKey(Schema.String),
          p_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments/:id',
    describeRoute({
      summary: 'Comment by id',
      security: [],
      tags: ['comments'],
      description:
        'This endpoint allows the client to retrieve a specific comment and all of its nested descendant replies.\n\n### Integration Tip:\n- Handy for linking directly to a deep comment thread or loading individual comment replies on demand.',
      operationId: 'getCommentById',
      responses: {
        '200': { description: 'A List of the Comments' },
        '404': { description: 'Comment Not Found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comments/preview',
    describeRoute({
      summary: 'Preview a comment',
      tags: ['comments'],
      description:
        "This endpoint allows the client to preview a comment's rendered HTML from Markdown without saving it.",
      operationId: 'previewComment',
      responses: {
        '200': {
          description: 'Rendered Comment Preview',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ processed_html: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({ description: 'The comment body in Markdown format' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/concepts',
    describeRoute({
      summary: 'Retrieve all accessible concepts',
      tags: ['concepts'],
      description:
        'Retrieve all accessible concepts in the system.\n\n### Concepts Overview:\n- Concepts are semantic tags generated automatically by analyzing article text using ML embeddings (`gemini-embedding-2`), rather than explicit user tags.\n- Primarily used for advanced semantic categorization, automated feeds, and interest mapping.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ConceptSchema))),
            },
          },
        },
        '401': { description: 'unauthorized' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          days: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/concepts/:id',
    describeRoute({
      summary: 'Retrieve details of a concept',
      tags: ['concepts'],
      description:
        'Retrieve details, settings, and popularity metrics of a single concept by ID.\n\n### Integration Tip:\n- Includes the semantic description, similarity thresholds, parent concept mappings, and scores.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConceptSchema)) },
          },
        },
        '401': { description: 'unauthorized' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/concepts/:id',
    describeRoute({
      summary: "Update a concept's metadata",
      tags: ['concepts'],
      description:
        "Update concept metadata such as description, similarity threshold, and custom score.\n\n### Parameter Guidelines:\n- **similarity_threshold**: Cosine distance threshold (range 0.0 to 1.0) determining how closely an article's embedding must align with the concept's anchor embedding to be classified under it.",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConceptSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          concept: Schema.optionalKey(
            Schema.Struct({
              score: Schema.optionalKey(Schema.Number),
              description: Schema.optionalKey(Schema.String),
              similarity_threshold: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/concepts/:id/articles',
    describeRoute({
      summary: 'Retrieve articles mapped to a concept',
      tags: ['concepts'],
      description:
        'Retrieve articles classified under this concept.\n\n### Parameter Guidelines:\n- **sort**: Set to `score` to sort articles by article popularity score descending. If omitted or set to any other value, sorting defaults to cosine similarity (closest first) secondary sorted by article score.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/concepts',
    describeRoute({
      summary: 'Retrieve all concepts (Admin)',
      tags: ['concepts', 'admin'],
      description:
        'Retrieve all concepts in the system including system and draft concepts. Admin credentials required.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ConceptSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/concepts',
    describeRoute({
      summary: 'Create a concept (Admin)',
      tags: ['concepts', 'admin'],
      description:
        'Create a new Concept.\n\n### Parameters:\n- **name**: Human readable label for the concept.\n- **description**: Detailed semantic definition used to generate the anchor embedding.\n- **similarity_threshold**: Target similarity threshold for categorizing articles under this concept.\n- **parent_id**: ID of parent concept, if establishing a hierarchy.',
      responses: {
        '201': {
          description: 'created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConceptSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          concept: Schema.optionalKey(
            Schema.Struct({
              name: Schema.String,
              description: Schema.optionalKey(Schema.String),
              parent_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              similarity_threshold: Schema.optionalKey(Schema.Number),
              score: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/concepts/:id',
    describeRoute({
      summary: 'Retrieve concept detail (Admin)',
      tags: ['concepts', 'admin'],
      description: 'Retrieve full details of a specific concept by ID. Admin credentials required.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConceptSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/concepts/:id',
    describeRoute({
      summary: 'Delete a concept (Admin)',
      tags: ['concepts', 'admin'],
      description: 'Permanently delete a concept by ID. Admin credentials required.',
      responses: { '204': { description: 'no content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/concepts/:id',
    describeRoute({
      summary: 'Update a concept (Admin)',
      tags: ['concepts', 'admin'],
      description: 'Update concept properties. Admin credentials required.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConceptSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          concept: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
              parent_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              similarity_threshold: Schema.optionalKey(Schema.Number),
              score: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/concepts/:id/trigger_lookback',
    describeRoute({
      summary: 'Trigger concept lookback backfill (Admin)',
      tags: ['concepts', 'admin'],
      description:
        'Trigger a background backfill worker to scan historical articles published in the last `N` days and evaluate them against this concept.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ days: Schema.Number.check(Schema.isInt()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/concepts/search',
    describeRoute({
      summary: 'Perform a semantic fuzzy search on concepts',
      tags: ['concepts'],
      description:
        "Allows authenticated clients to search concepts using Forem's semantic embeddings database.",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      name: Schema.optionalKey(Schema.String),
                      slug: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      parent_id: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                      score: Schema.optionalKey(Schema.Number),
                      similarity_threshold: Schema.optionalKey(Schema.NullOr(Schema.Number)),
                      created_at: Schema.optionalKey(Schema.String),
                      updated_at: Schema.optionalKey(Schema.String),
                      distance: Schema.optionalKey(Schema.Number),
                      similarity: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': { description: 'bad request' },
        '401': { description: 'unauthorized' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          threshold: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events',
    describeRoute({
      summary: 'Retrieve events',
      tags: ['events'],
      security: [],
      description:
        'Retrieve a list of events on the platform.\n\n### Query Parameters:\n- **type_of**: Filter events by their type (`live_stream`, `takeover`, `other`, `challenge`, `meetup`, `conference`).\n- **scope**: Set to `top_level` to exclude sub-events that belong to a parent event.\n- **members**: Set to `true` to expand `parent_events`, `sub_events`, and `schedule` metadata inline.\n- **parent_event_id**: Filter to sub-events belonging to a specific parent event ID.\n- **child_event_id**: Filter to parent events containing a specific child event ID.',
      operationId: 'getEvents',
      responses: {
        '200': {
          description: 'A list of events',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EventSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_of: Schema.optionalKey(
            Schema.Literals([
              'live_stream',
              'takeover',
              'other',
              'challenge',
              'meetup',
              'conference',
            ]),
          ),
          scope: Schema.optionalKey(Schema.Literal('top_level')),
          members: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          parent_event_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          child_event_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/events',
    describeRoute({
      summary: 'Create an event',
      tags: ['events'],
      description:
        'Create a new event. Requires administrator privileges.\nOptionally pass `parent_event_ids`, `sub_event_ids`, or `sub_event_memberships` to link hierarchy relationships atomically.\n\nSuccessful writes log `api_event_create` with the actor and target ids in the admin API audit log.',
      operationId: 'createEvent',
      responses: {
        '201': {
          description: 'Event created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events/:id',
    describeRoute({
      summary: 'Retrieve an event',
      tags: ['events'],
      security: [],
      description:
        'Retrieve a single event by ID with visible `parent_events`, `sub_events`, and `schedule`.',
      operationId: 'getEventById',
      responses: {
        '200': {
          description: 'The requested event',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/events/:id',
    describeRoute({
      summary: 'Delete an event',
      tags: ['events'],
      description:
        'Delete an event. Requires administrator privileges.\n\nSuccessful writes log `api_event_destroy` with the actor and target ids in the admin API audit log.',
      operationId: 'deleteEvent',
      responses: { '204': { description: 'Event deleted' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/events/:id',
    describeRoute({
      summary: 'Update an event',
      tags: ['events'],
      description:
        'Update an existing event. Requires administrator privileges.\nOptionally pass `parent_event_ids`, `sub_event_ids`, or `sub_event_memberships` to synchronize hierarchy relationships atomically.\n\nSuccessful writes log `api_event_update` with the actor and target ids in the admin API audit log.',
      operationId: 'updateEvent',
      responses: {
        '200': {
          description: 'Event updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EventInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events/:event_id/memberships',
    describeRoute({
      summary: 'Retrieve event hierarchy memberships and schedule',
      tags: ['events'],
      security: [],
      description:
        "Retrieve an event's parent events, sub-events, and live/upcoming/past schedule hero resolution.",
      operationId: 'getEventMemberships',
      responses: {
        '200': {
          description: 'Event hierarchy memberships',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventMembershipsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/events/:event_id/memberships',
    describeRoute({
      summary: 'Attach a sub-event to a parent event',
      tags: ['events'],
      description:
        'Attach an existing event as a sub-event of the given parent event. Requires administrator privileges.\nEnforces self-reference, duplicate, cycle, and maximum depth safeguards.\n\nSuccessful writes log `api_event_membership_create` in the admin API audit log.',
      operationId: 'createEventMembership',
      responses: {
        '201': {
          description: 'Event membership created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventMembershipSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EventMembershipInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/events/:event_id/memberships/:id',
    describeRoute({
      summary: 'Detach a sub-event from a parent event',
      tags: ['events'],
      description:
        'Remove the membership link between a parent event and a sub-event without deleting either event. Requires administrator privileges.\n\nSuccessful writes log `api_event_membership_destroy` in the admin API audit log.',
      operationId: 'deleteEventMembership',
      responses: { '204': { description: 'Event membership deleted' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/events/:event_id/memberships/:id',
    describeRoute({
      summary: 'Update a sub-event membership',
      tags: ['events'],
      description:
        'Update ordering, track/role label, or featured flag on a sub-event membership. Requires administrator privileges.\n\nSuccessful writes log `api_event_membership_update` in the admin API audit log.',
      operationId: 'updateEventMembership',
      responses: {
        '200': {
          description: 'Event membership updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventMembershipSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EventMembershipInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/feedback_messages/:id',
    describeRoute({
      summary: "Update a feedback message's status (Admin)",
      tags: ['feedback_messages', 'admin'],
      description:
        'Update the status of a user feedback message or report.\n\n### Feedback Messages Overview:\n- Feedback messages are submitted by users via support forms or content abuse reporting modals.\n- Requires Administrator privileges.\n- Used to track moderation/resolution workflows (e.g. marking a spam report as `Resolved`, `Spam`, or `Ignored`).',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feedback_message: Schema.optionalKey(Schema.Struct({ status: Schema.String })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/follows/tags',
    describeRoute({
      summary: 'Followed Tags',
      tags: ['followed_tags', 'tags'],
      description:
        "Retrieve the list of tags followed by the authenticated user.\n\n        ### Integration & Personalization Guidance:\n        - Requires authentication.\n        - Returns tags in ascending/popularity order based on user interactions.\n        - Useful for customizing the home feed interface, constructing personalized sidebar navigation, or displaying a user's customized topic preferences in a dashboard.",
      operationId: 'getFollowedTags',
      responses: {
        '200': {
          description: 'A List of followed tags',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FollowedTagSchema))),
            },
          },
        },
        '401': { description: 'unauthorized' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/followers/users',
    describeRoute({
      summary: 'Followers',
      tags: ['followers'],
      description:
        'This endpoint allows the client to retrieve a list of the followers they have.\n\n        ### Integration & Pagination Guidance:\n        - "Followers" are other users registered on the platform who follow the authenticated user.\n        - Supports pagination, defaulting to 80 followers per page.\n        - The `sort` query parameter determines the sorting order based on when the follow relationship was established.',
      operationId: 'getFollowers',
      responses: {
        '200': {
          description: 'A List of followers',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      type_of: Schema.optionalKey(
                        Schema.String.annotate({ description: 'user_follower by default' }),
                      ),
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                      user_id: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt32()).annotate({
                          description: "The follower's user id",
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: "The follower's name" }),
                      ),
                      path: Schema.optionalKey(
                        Schema.String.annotate({ description: "A path to the follower's profile" }),
                      ),
                      profile_image: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Profile image (640x640)' }),
                      ),
                    }).annotate({ description: 'A follower' }),
                  ),
                ),
              ),
            },
          },
        },
        '401': { description: 'unauthorized' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/follows',
    describeRoute({
      summary: 'Follow users or organizations',
      tags: ['follows'],
      description:
        'Follow users or organizations in bulk on behalf of the authenticated user.\n\n### Bulk Update Behavior:\n- Accepts arrays of `user_ids` and `organization_ids` in the request body.\n- Performs follow actions for all provided identifiers.\n- Highly efficient for onboarding flows or importing social connections.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ outcome: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          organization_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/health_checks/app',
    describeRoute({
      summary: 'Check app health',
      tags: ['health_checks'],
      security: [],
      description:
        'Basic application liveness check.\n\n### Usage Guidance:\n- Verifies that the Rails application process is running and responding to requests.\n- Does not check database or cache connectivity.\n- Typically used by load balancers, container orchestrators (like Kubernetes), or uptime checkers to verify container health.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'health-check-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/health_checks/database',
    describeRoute({
      summary: 'Check database connection',
      tags: ['health_checks'],
      security: [],
      description:
        'Database connection health check.\n\n### Usage Guidance:\n- Verifies that the application can successfully query the primary PostgreSQL database.\n- Used to monitor database pool status and connection health.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'health-check-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/health_checks/cache',
    describeRoute({
      summary: 'Check cache connection',
      tags: ['health_checks'],
      security: [],
      description:
        'Cache connection health check.\n\n### Usage Guidance:\n- Verifies that the application can successfully ping the Redis cache instance.\n- Used to monitor cache and background worker queue connection health.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'health-check-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/images',
    describeRoute({
      summary: 'upload an image',
      tags: ['images'],
      description:
        "Upload an image and get back a URL hosted by this Forem.\n\n### Using the URL:\n- Embed it in an article's `body_markdown`, e.g. `![A description](URL)`.\n- Set it as an article's cover image by passing it as `main_image` when creating or updating an article.\n\n### Limits:\n- One image per request, sent as `multipart/form-data` in the `image` field.\n- Allowed types: jpg, jpeg, jpe, gif, png, ico, bmp, dng, webp. Max 25MB.\n- Rate limited per user to a configurable number of uploads per configurable window (by default 10 per hour). Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable this endpoint.",
      operationId: 'uploadImage',
      responses: {
        '201': {
          description: 'created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ImageUrlSchema)) },
          },
        },
        '401': { description: 'unauthorized' },
        '422': { description: 'unprocessable' },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image: Schema.instanceOf(File).annotate({ description: 'The image file to upload.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/images/generate',
    describeRoute({
      summary: 'generate an image with AI',
      tags: ['images'],
      description:
        "Generate an image from a text prompt and get back a URL hosted by this Forem.\n\nThe image follows this Forem's cover image style and, unless `aspect_ratio` is given, is sized for its cover images. Use the URL in `body_markdown` or as an article's `main_image`, just like an uploaded image.\n\n### Limits:\n- `prompt` is required and may be up to 1000 characters.\n- Rate limited per user to a configurable number of generations per configurable window (by default 3 per day). Every attempt counts, including failed ones. Exceeding it returns `429` with a `Retry-After` header. Forem admins can change both values, or set the limit to 0 to disable this endpoint.\n- Returns `503` if AI image generation is not configured on this Forem.",
      operationId: 'generateImage',
      responses: {
        '201': {
          description: 'created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ImageUrlSchema)) },
          },
        },
        '401': { description: 'unauthorized' },
        '422': { description: 'unprocessable' },
        '429': { description: 'too many requests' },
        '503': { description: 'AI image generation unavailable' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({ description: 'A description of the image to generate.' }),
          aspect_ratio: Schema.optionalKey(
            Schema.Literals([
              '1:1',
              '2:3',
              '3:2',
              '3:4',
              '4:3',
              '4:5',
              '5:4',
              '9:16',
              '16:9',
              '21:9',
            ]).annotate({
              description: "Aspect ratio of the image. Defaults to this Forem's cover image shape.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/instance',
    describeRoute({
      summary: 'Retrieve instance configuration details',
      tags: ['instance'],
      description:
        'Retrieve configuration details for the current Forem instance.\n\n### Instance Metadata:\n- Bypasses authentication.\n- Returns public Forem version, branding parameters, community guidelines references, and supported features configurations.',
      security: [],
      responses: { '200': { description: 'successful' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/openapi.json',
    describeRoute({
      summary: 'OpenAPI description',
      tags: ['openapi'],
      security: [],
      description:
        'Retrieve the machine-readable OpenAPI contract for this Forem instance.\n\nAutomated clients should use this document instead of inferring endpoint schemas from responses or errors.',
      operationId: 'getOpenAPIDescription',
      responses: {
        '200': {
          description: 'The OpenAPI description',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    openapi: Schema.String,
                    info: Schema.Struct({}),
                    paths: Schema.Struct({}),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:organization_id/article_analytics',
    describeRoute({
      summary: 'Export article analytics for an organization',
      tags: ['analytics'],
      operationId: 'getOrganizationArticleAnalytics',
      description:
        'Requires the org_article_analytics organization feature and active membership. Members and admins can export published organization posts with stored lifetime counters. This includes article identifiers, URLs, page views, public reactions and comments. Counters are eventual lifetime totals. updated_at describes the article and is not a cursor for metric changes. Results use the current subforem and ID order. Page size is capped at 100 and page depth at 1000. Pass start and end together (YYYY-MM-DD, UTC, inclusive, at most 90 days) to add a daily series to each article with page views, comments and reactions by category, including reading list saves (counts only). reactions.total includes saves, as in the historical analytics endpoint. Days without activity are returned with zero counts. Daily values come from eventual rollups, so recent days may still be revised. An article whose rollup has not been built yet returns zeros for every day even if it had activity, and its past days can change once the rollup is first populated. Independent posts that mention the organization are excluded. Responses are never cached.',
      responses: {
        '200': {
          description: 'Organization article metrics',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()),
                      title: Schema.String,
                      path: Schema.String,
                      url: Schema.String,
                      user_id: Schema.Number.check(Schema.isInt()),
                      organization_id: Schema.Number.check(Schema.isInt()),
                      published_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      updated_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      page_views_count: Schema.Number.check(Schema.isInt()),
                      public_reactions_count: Schema.Number.check(Schema.isInt()),
                      comments_count: Schema.Number.check(Schema.isInt()),
                      daily: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            date: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            page_views: Schema.Number.check(Schema.isInt()),
                            comments: Schema.Number.check(Schema.isInt()),
                            reactions: Schema.Struct({
                              total: Schema.Number.check(Schema.isInt()),
                              like: Schema.Number.check(Schema.isInt()),
                              readinglist: Schema.Number.check(Schema.isInt()),
                              unicorn: Schema.Number.check(Schema.isInt()),
                              exploding_head: Schema.Number.check(Schema.isInt()),
                              raised_hands: Schema.Number.check(Schema.isInt()),
                              fire: Schema.Number.check(Schema.isInt()),
                            }),
                          }),
                        ).annotate({ description: 'Present only when start and end are given.' }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '401': { description: 'Organization membership or feature access required' },
        '404': { description: 'Organization not found' },
        '422': {
          description: 'Invalid date range',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String,
                    status: Schema.Number.check(Schema.isInt()).annotate({
                      jsonSchemaExamples: [422],
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:organization_id/article_reactions',
    describeRoute({
      summary: "List reactions on an organization's articles",
      tags: ['organizations'],
      operationId: 'getOrganizationArticleReactions',
      description:
        "Requires the org_article_reactions organization feature and organization admin access. Lists public reactions on the organization's published articles in the current subforem, newest first (created_at, then id). Reading list saves and privileged moderation reactions are never included. Results reflect current reactions, not an event log: removed reactions and reactions from deleted users disappear. Page size is capped at 100 (blank or non-positive values use 30); pages past 1000 return an empty array. Responses are never cached.",
      responses: {
        '200': {
          description: 'Article reactions',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      article_id: Schema.Number.check(Schema.isInt()),
                      category: Schema.String,
                      created_at: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      user: Schema.Struct({
                        user_id: Schema.Number.check(Schema.isInt()),
                        username: Schema.String,
                        name: Schema.String,
                        github_username: Schema.NullOr(Schema.String),
                        twitter_username: Schema.NullOr(Schema.String),
                      }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '401': { description: 'Organization admin access or feature access required' },
        '404': { description: 'Organization not found' },
        '422': { description: 'Invalid since timestamp or article_id' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:username',
    describeRoute({
      summary: 'An organization (by username)',
      tags: ['organizations'],
      security: [],
      description:
        'Retrieve public profile information for a single organization by its username.\n\n### Integration Tip:\n- Bypasses authentication.\n- Returns details like Tech Stack, Tagline, Story, website URLs, and joined date.',
      operationId: 'getOrganization',
      responses: {
        '200': {
          description: 'An Organization',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:organization_id_or_username/users',
    describeRoute({
      summary: "Organization's users",
      tags: ['organizations', 'users'],
      security: [],
      description:
        "Retrieve a list of public user profiles associated with the organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's unique numerical ID OR its string username (slug).\n- Ideal for displaying team member directory lists on organization/brand pages.",
      operationId: 'getOrgUsers',
      responses: {
        '200': {
          description: "An Organization's users (with ID)",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_username: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:organization_id_or_username/listings',
    describeRoute({
      summary: "Organization's listings",
      tags: ['organizations', 'listings'],
      security: [],
      description:
        "This endpoint has been retired and always returns an empty array for an existing organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's numerical ID or its string username (slug).",
      operationId: 'getOrgListings',
      responses: {
        '200': {
          description: "An Organization's listings (with ID)",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_username: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:organization_id_or_username/articles',
    describeRoute({
      summary: "Organization's Articles",
      tags: ['organizations', 'articles'],
      security: [],
      description:
        "Retrieve a list of articles published by the organization.\n\n### Path Parameter Options:\n- **organization_id_or_username**: Supports either the organization's unique numerical ID OR its string username (slug).\n- Returns articles in reverse chronological publication order.\n- Ideal for populating an organization's custom blog feed or publication listing.",
      operationId: 'getOrgArticles',
      responses: {
        '200': {
          description: "An Organization's Articles (with ID)",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema))),
            },
          },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organization_id_or_username: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations',
    describeRoute({
      summary: 'Organizations',
      tags: ['organizations'],
      security: [],
      description:
        'This endpoint allows the client to retrieve a list of Dev organizations.\n\n  It supports pagination, each page will contain 10 tags by default.',
      operationId: 'getOrganizations',
      responses: {
        '200': {
          description: 'A list of all organizations',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations',
    describeRoute({
      summary: 'Create an Organization',
      tags: ['organizations'],
      description:
        'This endpoint allows the client to create an organization with the provided parameters.\n        It requires a token from a user with `admin` privileges.',
      operationId: 'createOrganization',
      responses: {
        '201': { description: 'Successful' },
        '401': { description: 'Unauthorized' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OrganizationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:id',
    describeRoute({
      summary: 'An organization (by id)',
      tags: ['organizations'],
      security: [],
      description: 'This endpoint allows the client to retrieve a single organization by their id',
      operationId: 'getOrganizationById',
      responses: {
        '200': {
          description: 'An Organization',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/organizations/:id',
    describeRoute({
      summary: 'Update an organization by id',
      tags: ['organizations'],
      description: 'This endpoint allows the client to update an existing organization.',
      responses: {
        '200': { description: 'An Organization' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'organization Not Found' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrganizationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/organizations/:id',
    describeRoute({
      summary: 'Delete an Organization by id',
      tags: ['organizations'],
      description:
        'This endpoint allows the client to delete a single organization, specified by id',
      responses: { '200': { description: 'successful' }, '401': { description: 'unauthorized' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pages',
    describeRoute({
      summary: 'show details for all pages',
      security: [],
      tags: ['pages'],
      description:
        'Retrieve details for all Page objects in the system.\n\n        ### Pages Overview:\n        - Pages are custom static or dynamic views hosted on the Forem instance.\n        - Publicly visible unless restricted; pages belonging to unpublished events require page or event admin authentication.\n        - Helpful for building custom menus, rendering site policies, or embedding custom forms.\n        - Embed-only HTML pages (`template: "embed_html"`) are never included in this listing.\n\n        ### Organization embed pages:\n        Pass `kind=embed` with `organization_id` to list that organization\'s embed-only HTML pages instead, ordered by creation and including `body_html`, so a client can compare content before updating. This requires authentication as a site page admin, or, when the organization pages feature is enabled for the organization, as one of its admins or a holder of the `Resource Admin: OrganizationPageManagement` role. Other callers receive `401`, and responses are sent with `Cache-Control: private, no-store`.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PageSchema))),
            },
          },
        },
        '401': { description: 'unauthorized embed page listing' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          event_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          kind: Schema.optionalKey(Schema.Literal('embed')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pages',
    describeRoute({
      summary: 'pages',
      tags: ['pages'],
      description:
        'Create a new custom page. Requires site administrative privileges, or organization admin privileges for the specified `organization_id` (when the organization pages feature is enabled). Holders of the `Resource Admin: OrganizationPageManagement` role can also create pages of any organization with the organization pages feature enabled, without being a member; those writes add `via` and `organization_id` to the audit log entry.  Successful writes log `api_page_create` with the actor and target ids in the admin API audit log.\n\n        ### Body Parameter Guidelines:\n        - **title**: Heading displayed at the top of the page.\n        - **slug**: URL path identifier. Must be unique and URL-safe. For organization pages, scoped under `{org_slug}/{suffix}` (with the first page defaulting to `{org_slug}/readme`). For event pages, scoped under `events/{event_name_slug}/{event_variation_slug}/{suffix}` (with `.../readme` acting as the optional Showcase/README landing view).\n        - **body_markdown**: Content written in Markdown format.\n        - **body_json**: Optional JSON payload for API-consumed/structured data pages.\n        - **is_top_level_path**: Set to `true` to serve the page directly at the root (e.g. `/{slug}`) instead of under the default namespace `/page/{slug}`. Use with caution to avoid namespace collisions with core Forem paths.\n        - **template**: Layout styling options (`contained` or custom layouts). Organization Markdown pages always use `full_within_layout`; send `embed_html` to create an organization embed page (see below).\n        - **organization_id**: Optional ID of the organization this page belongs to.\n        - **event_id**: Optional ID of the event this page belongs to.\n        - **position**: Optional display order position for organization or event pages.\n        - **show_in_navigation**: Whether the page appears in organization or event tabs. Defaults to true. Only non-Showcase organization or event pages can set false. Hidden pages remain public at their URL and through the API.\n\n        ### Organization embed pages:\n        Send `template: "embed_html"` with `organization_id` to create an embed-only HTML page, served only inside sandboxed iframes through `{% embed %}`. The same callers who manage the organization\'s pages can create one, and site page admins must supply `organization_id` too.\n        - Only `title`, `description`, `body_html` and `slug` (or `slug_suffix`) are used. The slug is always `{org_slug}/embed/{suffix}`, and either the suffix or the full slug is accepted.\n        - `body_html` is stored as is and never rendered as Markdown or Liquid. It must be at most 256 KB and stay within the HTML nesting depth and element count limits.\n        - An organization can have at most 50 embed pages.\n        - The template is fixed at creation: an embed page can never become a Markdown page, and a Markdown page can never become an embed page.',
      responses: {
        '200': { description: 'successful' },
        '401': { description: 'unauthorized' },
        '422': { description: 'unprocessable' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the page' })),
          slug: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Used to link to this page in URLs, must be unique and URL-safe',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'For internal use, helps similar pages from one another',
            }),
          ),
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The text (in markdown) of the page (required unless the template is embed_html)',
            }),
          ),
          body_html: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For embed_html organization pages, the HTML document (required for them)',
            }),
          ),
          slug_suffix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For organization pages, the part of the slug after the organization prefix',
            }),
          ),
          body_json: Schema.optionalKey(
            Schema.String.annotate({ description: 'For JSON pages, the JSON body' }),
          ),
          is_top_level_path: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
            }),
          ),
          organization_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The ID of the organization the page belongs to' }),
          ),
          event_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The ID of the event the page belongs to' }),
          ),
          position: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Display order position for organization pages',
            }),
          ),
          show_in_navigation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether the page appears in organization tabs. Defaults to true. Only non-Showcase organization pages can set false. Hidden pages remain public at their URL and through the API.',
          }),
          template: Schema.Literals([
            'contained',
            'full_within_layout',
            'nav_bar_included',
            'json',
            'css',
            'txt',
            'embed_html',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('contained')))
            .annotate({ description: 'Controls what kind of layout the page is rendered in' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pages/:id',
    describeRoute({
      summary: 'show details for a page',
      security: [],
      tags: ['pages'],
      description:
        'Retrieve details for a single Page object specified by ID. Embed-only HTML pages (`template: "embed_html"`) return `404` unless the caller is authenticated and may manage the organization\'s pages (see `GET /api/pages` with `kind=embed`).',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pages/:id',
    describeRoute({
      summary: 'update details for a page',
      tags: ['pages'],
      description:
        "Update an existing page's details by ID. `show_in_navigation` controls organization tabs only. Hidden pages remain public at their URL and through the API. Only non-Showcase organization pages can set it to false. Requires site administrative privileges, or organization admin privileges for pages belonging to an organization. Holders of the `Resource Admin: OrganizationPageManagement` role can also update pages of any organization with the organization pages feature enabled, without being a member; those writes add `via` and `organization_id` to the audit log entry. For embed-only HTML pages, only `title`, `description`, `body_html` and `slug` (or `slug_suffix`) are used, the slug stays under `{org_slug}/embed/`, and changing `template` returns `422`; callers who cannot manage the organization's pages receive `404`.  Successful writes log `api_page_update` with the actor and target ids in the admin API audit log.",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PageSchema)) },
          },
        },
        '401': { description: 'unauthorized' },
        '422': { description: 'unprocessable' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pages/:id',
    describeRoute({
      summary: 'remove a page',
      tags: ['pages'],
      description:
        'Delete a custom page from the system by ID, including organization embed-only HTML pages. Requires site administrative privileges, or organization admin privileges for pages belonging to an organization. The `Resource Admin: OrganizationPageManagement` role cannot delete pages.  Successful writes log `api_page_destroy` with the actor and target ids in the admin API audit log.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PageSchema)) },
          },
        },
        '401': { description: 'unauthorized' },
        '422': { description: 'unprocessable' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pages/preview',
    describeRoute({
      summary: 'preview a page',
      tags: ['pages'],
      description:
        "Render a page's Markdown (including organization Liquid tags when `organization_id` is supplied) into HTML without saving it. Requires site administrative privileges, or, for the supplied `organization_id` when the organization pages feature is enabled, organization admin privileges or the `Resource Admin: OrganizationPageManagement` role.",
      operationId: 'previewPage',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ processed_html: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '401': { description: 'unauthorized' },
        '422': { description: 'unprocessable' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body_markdown: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text (in markdown) of the page' }),
          ),
          body_html: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Raw HTML for site admin pages when body_markdown is omitted',
            }),
          ),
          organization_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).annotate({
              description:
                'The ID of the organization the page belongs to, if previewing an organization page',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcast_episodes',
    describeRoute({
      summary: 'Podcast Episodes',
      security: [],
      tags: ['podcast_episodes'],
      description:
        'Retrieve a list of podcast episodes published on the platform.\n\n        ### Integration Guidance:\n        - Bypasses authentication (can be accessed publicly).\n        - Only returns active episodes belonging to published/reachable podcasts.\n        - Episodes are returned in reverse chronological order based on their publication date.\n        - The `username` query parameter is the unique slug of the podcast channel (e.g. `codenewbie`).\n\n        It supports pagination, each page will contain 30 episodes by default.',
      operationId: 'getPodcastEpisodes',
      responses: {
        '200': {
          description: 'A List of Podcast episodes filtered by username',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PodcastEpisodeIndexSchema))),
            },
          },
        },
        '404': { description: 'Unknown Podcast username' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/profile_images/:username',
    describeRoute({
      summary: 'A Users or organizations profile image',
      tags: ['profile images'],
      description:
        'Retrieve the profile image URL and configuration for a user or organization by username.\n\n        ### Integration Details:\n        - Bypasses authentication.\n        - Convenient for quickly displaying avatars/icons in comments lists, headers, or sidebar elements without requesting the full user profile model.',
      operationId: 'getProfileImage',
      responses: {
        '200': {
          description: 'An object containing profile image details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '404': { description: 'Resource Not Found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reactions/toggle',
    describeRoute({
      summary: 'toggle reaction',
      tags: ['reactions'],
      description:
        'Toggle a reaction on a target resource (Article, Comment, or User) on behalf of the authenticated user.\n\n        ### Toggle Logic:\n        - **First Request**: Creates a new reaction of the specified category on the reactable target.\n        - **Second Request (with same parameters)**: Deletes the existing reaction.\n        - Particularly useful for simple, interactive UI buttons like "Like", "Unicorn", or "Save" where clicking toggles the active state.',
      responses: { '200': { description: 'successful' }, '401': { description: 'unauthorized' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.Literals(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
          reactable_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          reactable_type: Schema.Literals(['Comment', 'Article', 'User']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reactions',
    describeRoute({
      summary: 'create reaction',
      tags: ['reactions'],
      description:
        'Create a reaction on a target resource (Article, Comment, or User) on behalf of the authenticated user.\n\n        ### Usage Details:\n        - Unlike the toggle endpoint, this endpoint is idempotent: multiple requests to react with the same category to the same target will return the existing reaction without deleting it.',
      responses: { '200': { description: 'successful' }, '401': { description: 'unauthorized' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.Literals(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
          reactable_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          reactable_type: Schema.Literals(['Comment', 'Article', 'User']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/readinglist',
    describeRoute({
      summary: 'Readinglist',
      tags: ['readinglist'],
      description:
        'Retrieve the list of articles saved to the authenticated user\'s reading list.\n\n        ### Integration Guidance:\n        - Requires authentication.\n        - Under the hood, this endpoint retrieves articles that the user has reacted to with the `"save"` reaction category.\n        - Supports pagination, defaulting to 30 articles per page.\n        - Returned objects conform to the standard `ArticleIndex` schema.',
      operationId: 'getReadinglist',
      responses: {
        '200': {
          description: 'A list of articles in the users readinglist',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/recommended_articles_lists',
    describeRoute({
      summary: 'Retrieve all recommended articles lists',
      tags: ['recommended_articles_lists'],
      description:
        'Retrieve a list of all recommended articles lists configured in the system.\n\n### Overview:\n- Recommended Articles Lists are curated selections of articles pinned or recommended in layout regions (e.g. `main_feed` or `sidebar`).\n- Supports search by list name and standard query pagination.\n- Requires Administrator privileges.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(RecommendedArticlesListSchema)),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/recommended_articles_lists',
    describeRoute({
      summary: 'Create or update a recommended articles list',
      tags: ['recommended_articles_lists'],
      description:
        'Create a new recommended articles list or update an existing one. Requires Administrator privileges.\n\n### Body Parameter Guidelines:\n- **name**: Curated list title or label (e.g. "Editor\'s Choice").\n- **placement_area**: Target UI layout region (e.g. `main_feed`, `sidebar_top`, `onboarding`).\n- **expires_at**: ISO 8601 timestamp after which the list recommendation automatically expires.\n- **user_id**: Owner/curator numeric user ID.\n- **article_ids**: Staged array of numeric article IDs to include in the recommendation sequence.',
      responses: {
        '201': {
          description: 'created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecommendedArticlesListSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          placement_area: Schema.String,
          expires_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          user_id: Schema.Number.check(Schema.isInt()),
          article_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/recommended_articles_lists/:id',
    describeRoute({
      summary: 'Retrieve details of a recommended articles list',
      tags: ['recommended_articles_lists'],
      description:
        'Retrieve full details and nested article lists for a specific recommended articles list by ID. Requires Admin credentials.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecommendedArticlesListSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/recommended_articles_lists/:id',
    describeRoute({
      summary: 'Update a recommended articles list',
      tags: ['recommended_articles_lists'],
      description:
        'Update an existing recommended articles list by ID. Requires Admin credentials.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecommendedArticlesListSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          placement_area: Schema.optionalKey(Schema.String),
          expires_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          article_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/related_articles',
    describeRoute({
      summary: 'Discover public community articles',
      tags: ['articles'],
      operationId: 'getRelatedArticles',
      description:
        'Requires active membership and the org_related_articles feature for organization_id. Query supports up to five comma-separated alternative names and date bounds. In keyword matching, a name of several words matches those words next to each other; hybrid semantic candidates are not phrase-filtered and need not contain the phrase. Page size is capped at 100, page at 1000. Keyword mode sorts newest first unless sort=relevance. Each result carries discovery_rank, a relevance score comparable within one response but not across responses. Hybrid mode fuses at most 100 keyword and 100 semantic candidates using reciprocal rank fusion; it is not an exhaustive export. Semantic candidates require cosine distance <= 0.4. Query embeddings are cached for one hour. Missing vectors remain eligible for keyword matches; provider failures fall back to keyword. X-Discovery-Mode reports the effective mode; hybrid also returns X-Discovery-Candidate-Limit: 200 and X-Discovery-Exhaustive: false. discovery_match identifies keyword/semantic sources. Visibility, community, score and publication-date filters apply before candidate limits. Keyword matches include author/org metadata and are not literal body-mention counts.',
      responses: {
        '200': {
          description: 'Public articles',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    (() => {
                      const M0 = ArticleIndexSchema
                      const M1 = Schema.Struct({
                        discovery_match: Schema.Array(Schema.Literals(['keyword', 'semantic'])),
                        discovery_rank: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Relevance score, comparable within one response only.',
                          }),
                        ),
                      })
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
                  ),
                ),
              ),
            },
          },
        },
        '401': { description: 'Authentication required' },
        '404': { description: 'Organization not found' },
        '422': { description: 'Invalid query or date interval' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          mode: Schema.Literals(['keyword', 'hybrid']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('keyword')),
          ),
          q: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ),
          sort: Schema.Literals(['recent', 'relevance']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('recent')),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/request_redirects',
    describeRoute({
      summary: 'Retrieve all request redirects (Admin)',
      tags: ['request_redirects', 'admin'],
      description:
        'Retrieve a list of all request redirects configured on the platform.\n\n### Redirects Overview:\n- Redirects map incoming HTTP request paths or domains to specific target destination URLs (301 or 302 redirects).\n- Primarily used for managing vanity URLs, legacy path support, or domain migrations.\n- Requires Administrator privileges.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RequestRedirectSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/request_redirects',
    describeRoute({
      summary: 'Create a request redirect (Admin)',
      tags: ['request_redirects', 'admin'],
      description:
        'Create a new request redirect route. Requires Administrator privileges.\n\n### Body Parameter Guidelines:\n- **original_url**: The source path (e.g. `/old-page`) to intercept.\n- **destination_url**: The target destination (e.g. `https://myforem.com/new-page`) to redirect users to.\n- **request_domain**: The domain scope (e.g. `dev.to`) where this redirect rule applies.',
      responses: {
        '201': {
          description: 'created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestRedirectSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_redirect: Schema.optionalKey(
            Schema.Struct({
              original_url: Schema.String,
              destination_url: Schema.String,
              request_domain: Schema.String,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/request_redirects/:id',
    describeRoute({
      summary: "Retrieve a request redirect's details (Admin)",
      tags: ['request_redirects', 'admin'],
      description:
        'Retrieve details of a single request redirect route by ID. Requires Admin credentials.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestRedirectSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/request_redirects/:id',
    describeRoute({
      summary: 'Delete a request redirect (Admin)',
      tags: ['request_redirects', 'admin'],
      description:
        'Delete a request redirect route, disabling the routing intercept immediately. Requires Admin credentials.',
      responses: { '204': { description: 'no content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/request_redirects/:id',
    describeRoute({
      summary: 'Update a request redirect (Admin)',
      tags: ['request_redirects', 'admin'],
      description:
        'Update details (paths or domain scope) of an existing redirect route by ID. Requires Admin credentials.',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequestRedirectSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_redirect: Schema.optionalKey(
            Schema.Struct({
              original_url: Schema.optionalKey(Schema.String),
              destination_url: Schema.optionalKey(Schema.String),
              request_domain: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subforems',
    describeRoute({
      summary: 'Retrieve all discoverable subforems',
      tags: ['subforems'],
      description:
        'Retrieve a list of all discoverable subforems/communities.\n\n### Subforems Overview:\n- Subforems represent distinct sub-communities or specialized sections hosted within the Forem instance.\n- Bypasses authentication (can be accessed publicly).\n- Returns list of names, slugs, color schemes, and target interests.',
      security: [],
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubforemSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/surveys',
    describeRoute({
      summary: 'List surveys',
      tags: ['surveys'],
      description:
        'Retrieve a list of surveys configured on the platform.\n\n### Surveys Overview:\n- Surveys are admin-defined questionnaires consisting of multiple choice or text polls.\n- Requires Administrator authorization.\n- Supports standard pagination controls and active status filtering.',
      operationId: 'getSurveys',
      responses: {
        '200': {
          description: 'A list of surveys',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SurveySchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/surveys',
    describeRoute({
      summary: 'Create a survey',
      tags: ['surveys'],
      description:
        'Create a new survey with optional nested polls and poll options. Requires Administrator privileges.',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SurveyWithPollsSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SurveyInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/surveys/:id_or_slug',
    describeRoute({
      summary: 'A survey with polls',
      tags: ['surveys'],
      description:
        'Retrieve a single survey (by ID or slug) with its nested structure.\n\n### Nested Format Details:\n- Returns the target Survey object including all associated Polls, multiple choice options, and configuration states.\n- Requires Administrator authorization.',
      operationId: 'getSurveyByIdOrSlug',
      responses: {
        '200': {
          description: 'A survey with nested polls and options',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SurveyWithPollsSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/surveys/:id_or_slug',
    describeRoute({
      summary: 'Delete a survey',
      tags: ['surveys'],
      description: 'Delete an existing survey. Requires Administrator privileges.',
      responses: {
        '204': { description: 'No Content' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/surveys/:id_or_slug',
    describeRoute({
      summary: 'Update a survey',
      tags: ['surveys'],
      description:
        'Update an existing survey, including its polls and options. Requires Administrator privileges.',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SurveyWithPollsSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SurveyInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/surveys/:id_or_slug/poll_votes',
    describeRoute({
      summary: 'Survey poll votes',
      tags: ['surveys'],
      description:
        'Retrieve multiple-choice poll votes for a specific survey.\n\n### Cursor Pagination Tip:\n- Uses cursor-based pagination to safely stream high volumes of voting records.\n- Specify the `after` query parameter with the last retrieved record ID to get the next page.\n- Requires Administrator authorization.',
      operationId: 'getSurveyPollVotes',
      responses: {
        '200': {
          description: 'Poll votes',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PollVoteSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/surveys/:id_or_slug/poll_text_responses',
    describeRoute({
      summary: 'Survey poll text responses',
      tags: ['surveys'],
      description:
        'Retrieve free-text poll responses for a specific survey.\n\n### Integration & Cursor Tip:\n- Fetches written user answers for text-input questions.\n- Uses cursor-based pagination (`after` query param) to stream responses.\n- Requires Administrator authorization.',
      operationId: 'getSurveyPollTextResponses',
      responses: {
        '200': {
          description: 'Poll text responses',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PollTextResponseSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags',
    describeRoute({
      summary: 'Tags',
      tags: ['tags'],
      security: [],
      description:
        'Retrieve a list of tags used on the platform, ordered by popularity.\n\n### Integration Tips:\n- Bypasses authentication (can be accessed publicly).\n- Ordered by overall popularity/usage metrics on the platform.\n- Useful for autocomplete inputs in article editors and tag selection screens in settings.\n- Supports global navigation and explore lists.\n- Pass `name` to look up one tag by its exact name, for example to find its ID.\n  The lookup also finds tags that are not supported.\n\nIt supports pagination, each page will contain 10 tags by default.',
      operationId: 'getTags',
      responses: {
        '200': {
          description: 'A List of all tags',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tags',
    describeRoute({
      summary: 'Create a tag',
      tags: ['tags'],
      description:
        "Create a tag before it appears on an article.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful creation writes an admin API audit entry.\nAccepts a required alphanumeric name of at most 30 characters, plus the optional fields accepted by tag update.\nReturns the same fields as tag update.  A duplicate name returns 422 with an error and the existing tag's id, without changing that tag.",
      operationId: 'createTag',
      responses: {
        '201': {
          description: 'The created tag',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExtendedTagSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Invalid tag or duplicate name',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.String,
                    status: Schema.Number.check(Schema.isInt()).annotate({
                      jsonSchemaExamples: [422],
                    }),
                    id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Existing tag id, present only for duplicate names',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 30, {
              expected: 'a string of at most 30 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['javascript'] }),
          pretty_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          short_summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
          wiki_body_markdown: Schema.optionalKey(Schema.NullOr(Schema.String)),
          supported: Schema.optionalKey(Schema.Boolean),
          bg_color_hex: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['#1E90FF'] }),
          ),
          text_color_hex: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['#FFFFFF'] }),
          ),
          context_note_instructions: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags/supported',
    describeRoute({
      summary: 'Supported tags',
      tags: ['tags'],
      security: [],
      description:
        "Retrieve every tag supported on the platform (or current subforem), ordered by popularity.\n\n### Integration Tips:\n- Bypasses authentication (can be accessed publicly).\n- Not paginated: returns the complete list of supported tags in a single response.\n- Edge cached; changes to a tag's supported status are purged from the cache automatically.",
      operationId: 'getSupportedTags',
      responses: {
        '200': {
          description: 'A List of all supported tags',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/tags/:id',
    describeRoute({
      summary: 'Update a tag',
      tags: ['tags'],
      description:
        "Update a tag's display details and wiki by ID.\n\nRequires an API key that belongs to a super admin, an admin, or a user with the `single_resource_admin` role on Tag. Each update is written to the admin API audit log.\n\n### Body Parameter Guidelines:\n- All fields are optional; only the fields you send are changed.\n- **pretty_name**: Display name for the tag, e.g. `JavaScript` for `javascript`.\n- **short_summary**: Short description shown with the tag.\n- **wiki_body_markdown**: Markdown body of the tag's wiki.\n- **supported**: Whether the tag is supported on the platform.\n- **bg_color_hex** / **text_color_hex**: Tag colors as hexadecimal values, e.g. `#1E90FF`.\n- **context_note_instructions**: Instructions shown to people who add a context note to a post with this tag.\n\nThe tag's `name` cannot be changed. The response has the fields of an item in `GET /api/tags` plus every editable field, so callers can confirm the edit.",
      operationId: 'updateTag',
      responses: {
        '200': {
          description: 'The updated tag',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExtendedTagSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Tag not found' },
        '422': { description: 'Unprocessable entity' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          short_summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
          wiki_body_markdown: Schema.optionalKey(Schema.NullOr(Schema.String)),
          supported: Schema.optionalKey(Schema.Boolean),
          bg_color_hex: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['#1E90FF'] }),
          ),
          text_color_hex: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['#FFFFFF'] }),
          ),
          context_note_instructions: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tags/:id/moderators',
    describeRoute({
      summary: 'Add a tag moderator',
      tags: ['tags'],
      description:
        'Make a user a moderator of a tag, with the same effects as adding them on the admin tag page: the tag moderator role, the trusted role, tag moderator newsletter emails, a confirmation email, and the tag marked as supported.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful change writes an admin API audit entry.\nReturns 422 if the user is already a moderator of the tag.',
      operationId: 'addTagModerator',
      responses: {
        '201': {
          description: 'The moderator was added',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    tag_id: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    tag_name: Schema.String,
                    user_id: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    username: Schema.String,
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Tag or user not found' },
        '422': { description: 'The user is already a moderator of the tag' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ben'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tags/:id/moderators',
    describeRoute({
      summary: 'Remove a tag moderator',
      tags: ['tags'],
      description:
        "Remove a user's moderator role on a tag, with the same effects as removing them on the admin tag page.\n\nRequires an API key for an admin, super admin, or single resource admin on Tag.  Each successful change writes an admin API audit entry.\nReturns 422 if the user is not a moderator of the tag.",
      operationId: 'removeTagModerator',
      responses: {
        '200': {
          description: 'The moderator was removed',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    tag_id: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    tag_name: Schema.String,
                    user_id: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    username: Schema.String,
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Tag or user not found' },
        '422': { description: 'The user is not a moderator of the tag' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ben'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/trends',
    describeRoute({
      summary: 'Trends',
      security: [],
      tags: ['trends'],
      description:
        'Retrieve a list of active trends.\n\n### Trends Overview & Score Calculation:\n- Trends represent hot topics or semantic themes currently being heavily discussed in the community.\n- They are computed by clustering semantic concept embeddings of recently published articles.\n- The `score` reflects the volume and engagement (views, comments, reactions) of articles associated with the trend.\n- Returned trends are ordered by score and recency.\n- Publicly accessible without authentication.\n\nIt supports pagination, each page will contain 10 trends by default.',
      operationId: 'getTrends',
      responses: {
        '200': {
          description: 'A List of Trends',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TrendSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/trends/:id_or_slug',
    describeRoute({
      summary: 'A Trend',
      security: [],
      tags: ['trends'],
      description:
        'Retrieve details of a single trend using either its numeric ID or unique slug.\n\n### Usage Guidance:\n- Useful for loading details of a trending topic (description, score, and slug details) to render header sections on trending tag or topic pages.',
      operationId: 'getTrend',
      responses: {
        '200': {
          description: 'A Trend',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '404': { description: 'Trend Not Found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/trends/:trend_id_or_slug/articles',
    describeRoute({
      summary: 'Articles in a Trend',
      security: [],
      tags: ['trends'],
      description:
        "Retrieve a list of published articles belonging to a trend.\n\n### Article Ordering & Proximity:\n- Articles are mapped to trends based on their embedding distance to the trend's centroid.\n- Returned articles are ordered by proximity/similarity (distance) first (most relevant posts first), and then by overall article engagement score.\n- Supports pagination, each page will contain 10 articles by default.",
      operationId: 'getTrendArticles',
      responses: {
        '200': {
          description: 'A List of Articles in the Trend',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleIndexSchema))),
            },
          },
        },
        '404': { description: 'Trend Not Found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ trend_id_or_slug: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/users/:id/suspend',
    describeRoute({
      summary: 'Suspend a User',
      tags: ['users'],
      description:
        "Suspend a user's account.\n\n### Suspension Details:\n- The user associated with the API key must have an `admin` or `moderator` role.\n- Assigns the `suspended` role to the user, preventing them from posting new content (articles or comments) while suspended.\n- Existing content is not deleted.\n- Suspended users are not notified in the UI; if you want them to know, you must notify them explicitly.",
      operationId: 'suspendUser',
      responses: {
        '204': { description: 'User successfully unpublished' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Unknown User ID' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/users/:id/limited',
    describeRoute({
      summary: 'Add limited role for a User',
      tags: ['users'],
      description:
        "Limit a user's account permissions.\n\n### Limited Details:\n- Requires `admin` or `moderator` privileges.\n- Assigns the `limited` role, which rate-limits notifications generated by their actions (such as publishing new posts or comments).\n- Does not restrict content creation or delete content.",
      operationId: 'limitUser',
      responses: {
        '204': { description: 'User successfully limited' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Unknown User ID' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id/limited',
    describeRoute({
      summary: 'Remove limited for a User',
      tags: ['users'],
      description:
        'Remove the limited role, restoring the user to general privileges. Requires `admin` or `moderator` role.',
      operationId: 'unLimitUser',
      responses: {
        '204': { description: 'User successfully un-limited' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Unknown User ID' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/users/:id/spam',
    describeRoute({
      summary: 'Add spam role for a User',
      tags: ['users'],
      description:
        'Flag a user as spammer.\n\n### Spam Role Details:\n- Requires `admin` or `moderator` privileges.\n- Stops the user from creating new posts or comments, acting as a shadowban or block on activity.\n- Existing content remains but is hidden from search/feeds.',
      operationId: 'spamUser',
      responses: {
        '204': { description: 'Spam role assigned to the user successfully' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Unknown User ID' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id/spam',
    describeRoute({
      summary: 'Remove spam role from a User',
      tags: ['users'],
      description:
        'Unflag a user as spammer, restoring general permissions. Requires `admin` or `moderator` role.',
      operationId: 'unSpamUser',
      responses: {
        '204': { description: 'Successfully removed the spam role from a user' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Unknown User ID' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/users/:id/trusted',
    describeRoute({
      summary: 'Add trusted role for a User',
      tags: ['users'],
      description:
        'Assign the trusted role to a user.\n\n### Trusted Role Details:\n- Requires `admin` or `moderator` privileges.\n- Trusted users gain privileges like casting flag votes on inappropriate content or participating in priority review queues.\n- Triggers a system notification and an email to the user.',
      operationId: 'trustUser',
      responses: {
        '204': { description: 'Trusted role assigned to the user successfully' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Unknown User ID' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id/trusted',
    describeRoute({
      summary: 'Remove trusted role from a User',
      tags: ['users'],
      description:
        'Revoke the trusted role, returning the user to general status. Requires `admin` or `moderator` role.',
      operationId: 'unTrustUser',
      responses: {
        '204': { description: 'Successfully removed the trusted role from a user' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Unknown User ID' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/users/:id/base_subscriber',
    describeRoute({
      summary: 'Add base_subscriber role for a User',
      tags: ['users'],
      description:
        'Assign the base_subscriber role to a user.\n\n### Base Subscriber Details:\n- Requires an admin role or the `super_moderator` role.\n- Uses the same path as granting "Base Subscriber" in the admin UI: adds the role, adds a note to the user, and sends the user the base subscriber email.\n- Idempotent: if the user already has the role, nothing changes (no note, no email) and the response is still 204.',
      operationId: 'addBaseSubscriber',
      responses: {
        '204': { description: 'base_subscriber role assigned to the user successfully' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Unknown User ID' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id/base_subscriber',
    describeRoute({
      summary: 'Remove base_subscriber role from a User',
      tags: ['users'],
      description:
        'Remove the base_subscriber role from a user. Other roles are not changed. Requires an admin role or the `super_moderator` role.',
      operationId: 'removeBaseSubscriber',
      responses: {
        '204': { description: 'Successfully removed the base_subscriber role from a user' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Unknown User ID' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/me',
    describeRoute({
      summary: 'The authenticated user',
      tags: ['users'],
      description:
        'Returned only for delegated Bearer tokens, on any Bearer-capable endpoint, when the configured JWKS endpoint cannot be reached or returns an unusable key set and no cached keys remain. Invalid tokens are 401, never 503.',
      operationId: 'getUserMe',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
        '401': { description: 'Unauthorized' },
        '503': { description: 'Delegated access unavailable' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id',
    describeRoute({
      summary: 'A User',
      tags: ['users'],
      security: [],
      description:
        "This endpoint allows the client to retrieve a single user, either by id or by the user's username.\n\n### Path Parameter Options:\n- **id**: Can be either the user's unique numerical ID (e.g. `123`) OR the user's string username (e.g. `ben`).\n- Note that the returned user object schema (`ExtendedUser`) includes extended profile statistics and social link details.",
      operationId: 'getUser',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/search',
    describeRoute({
      summary: 'Search for users',
      tags: ['users'],
      description:
        'Search for a user by email address.\n\n### Permissions & Context:\n- Requires administrative privileges (`api-key` of an administrator).\n- Used to verify account existence or map email addresses to platform usernames.',
      operationId: 'searchUsers',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExtendedUserSchema)) },
          },
        },
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/users/:id/unpublish',
    describeRoute({
      summary: "Unpublish a User's Articles and Comments",
      tags: ['users'],
      description:
        'This endpoint allows the client to unpublish all of the articles and comments created by a user.\n\n### Administrative Action:\n- Requires the authenticated user to be an Administrator.\n- This is a destructive administrative action that immediately unpublishes all posts/comments from public feeds.\n- Ideal for handling spam accounts or cleanup operations.',
      operationId: 'unpublishUser',
      responses: {
        '204': { description: "User's articles and comments successfully unpublished" },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/users',
    describeRoute({
      summary: 'List all users (Admin)',
      tags: ['users', 'admin'],
      description:
        'Retrieve a list of all users registered on the platform.\n\n### Permissions & Filters:\n- Requires Super Admin privileges.\n- Allows filtering by exact `email` or `username`.\n- Returns paginated list of extended user objects containing email addresses, registration dates, roles, and administrative statuses.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          email: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/users',
    describeRoute({
      summary: 'Invite a User',
      tags: ['users', 'admin'],
      description:
        'Invite a new user to join the platform by email.\n\n### Super Admin Action:\n- Requires Super Admin privileges.\n- Triggers a system invitation flow and sends an invitation email containing a sign-up link.\n- Handy for invite-only platforms or private enterprise instances.',
      operationId: 'postAdminUsersCreate',
      responses: { '200': { description: 'Successful' } },
    }),
    validator('json', Schema.toStandardSchemaV1(UserInviteParamSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/users/:id',
    describeRoute({
      summary: 'Get user detail (Admin)',
      tags: ['users', 'admin'],
      description:
        'Retrieve details of a single user by numerical ID.\n\n### Super Admin Action:\n- Requires Super Admin privileges.\n- Includes administrative settings, audit notes, email newsletter preferences, and OAuth login identity states.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/admin/users/:id',
    describeRoute({
      summary: 'Update user profile (Admin)',
      tags: ['users', 'admin'],
      description:
        "Update a user's public profile fields (name, location, bio summary, website) on their behalf. Requires Super Admin credentials.",
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          summary: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          website_url: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/users/:id/email',
    describeRoute({
      summary: 'Update user email (Admin)',
      tags: ['users', 'admin'],
      description:
        "Update a user's primary registration email address. Requires Super Admin credentials.",
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/users/:id/status',
    describeRoute({
      summary: 'Update user moderation status (Admin)',
      tags: ['users', 'admin'],
      description:
        "Manually update a user's moderation status.\n\n### Status Details:\n- **status**: Allowed target states (e.g. `active`, `suspended`, `banned`).\n- **note**: Required reason text recorded in the user's moderation log audit history.\n- Requires Super Admin privileges.",
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.String, note: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/users/:id/notification_settings',
    describeRoute({
      summary: 'Update user notification settings (Admin)',
      tags: ['users', 'admin'],
      description:
        "Update a user's email notification preferences (e.g., unsubscribing them from the system newsletter or the periodic digest). Any subset of the listed properties may be supplied; at least one is required. Requires Super Admin credentials.",
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notification_setting: Schema.Struct({
            email_newsletter: Schema.optionalKey(Schema.Boolean),
            email_digest_periodic: Schema.optionalKey(Schema.Boolean),
            email_comment_notifications: Schema.optionalKey(Schema.Boolean),
            email_follower_notifications: Schema.optionalKey(Schema.Boolean),
            email_mention_notifications: Schema.optionalKey(Schema.Boolean),
            email_unread_notifications: Schema.optionalKey(Schema.Boolean),
            email_badge_notifications: Schema.optionalKey(Schema.Boolean),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/users/:id/merge',
    describeRoute({
      summary: 'Merge user into another (Admin)',
      tags: ['users', 'admin'],
      description:
        'Merge a duplicate user account into a target main account.\n\n### Account Merging Behavior:\n- Transfers all comments, articles, reactions, and follows to the target user (`merge_user_id`).\n- Deletes/destroys the source user account in the background once its content has been transferred, so it may still exist briefly after this request returns.\n- High risk! Action is permanent and irreversible.\n- Requires Super Admin credentials.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ merge_user_id: Schema.Number.check(Schema.isInt()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/users/:user_id/notes',
    describeRoute({
      summary: 'List notes for a user (Admin)',
      tags: ['users', 'admin'],
      description:
        'Retrieve all moderator/administrator audit log notes appended to a user. Requires Super Admin credentials.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/users/:user_id/notes',
    describeRoute({
      summary: 'Add a note to a user (Admin)',
      tags: ['users', 'admin'],
      description:
        'Add a new moderation/audit note to a user.\n\n### Audit Logging Guidelines:\n- **content**: Plaintext description of behavior, infraction, or actions taken.\n- **reason**: Categorized classification (e.g. `spam`, `abuse`, `harassment`, `administrative`).\n- Requires Super Admin credentials.',
      responses: { '201': { description: 'created' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ content: Schema.String, reason: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/users/:user_id/identities',
    describeRoute({
      summary: 'List identities for a user (Admin)',
      tags: ['users', 'admin'],
      description:
        'Retrieve all linked OAuth identities (e.g., GitHub, Twitter, Apple) for a user. Requires Super Admin credentials.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/users/:user_id/identities',
    describeRoute({
      summary: 'Link an identity to a user (Admin)',
      tags: ['users', 'admin'],
      description:
        "Manually link an OAuth provider identity to a user. Requires Super Admin credentials.\n\n### Identity Binding:\n- **provider**: The login provider name (e.g. `github`, `twitter`).\n- **uid**: The provider's unique user identifier.\n- **username**: The user's username on the provider's service.",
      responses: { '201': { description: 'created' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String,
          uid: Schema.String,
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/users/:user_id/identities/:id',
    describeRoute({
      summary: 'Unlink an identity from a user (Admin)',
      tags: ['users', 'admin'],
      description:
        'Unlink a specific OAuth login provider identity from a user by identity ID. Requires Super Admin credentials.',
      responses: { '204': { description: 'no content' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/users/identities/bulk',
    describeRoute({
      summary: 'Bulk link identities (Admin)',
      tags: ['users', 'admin'],
      description:
        'Bulk link OAuth identities across multiple users (up to 1,000 entries per request). Entries with a blank, NUL-containing, or > 2,000-byte uid are reported per-entry with status "invalid" without aborting the rest of the batch. Requires Super Admin credentials.',
      responses: { '200': { description: 'successful' } },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String,
          identities: Schema.Array(
            Schema.Struct({
              user_id: Schema.Number.check(Schema.isInt()),
              uid: Schema.String.annotate({
                description:
                  'Provider UID (non-blank UTF-8 without NUL bytes, at most 2,000 bytes).',
              }),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/videos',
    describeRoute({
      summary: 'Articles with a video',
      tags: ['videos', 'articles'],
      security: [],
      description:
        'Retrieve a list of articles that contain uploaded videos.\n\n### Videos Overview:\n- Bypasses authentication (can be accessed publicly).\n- Returns articles that are published and include a video asset.\n- Articles are ordered by descending popularity (views, watch time, and reactions).\n- By default, returns 24 video articles per page.',
      operationId: 'videos',
      responses: {
        '200': {
          description: 'A List of all articles with videos',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoArticleSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(24))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
