import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ArticleSchema,
  ArticleIndexSchema,
  CommentSchema,
  FollowedTagSchema,
  PageSchema,
  PodcastEpisodeIndexSchema,
  TagSchema,
  UserSchema,
  UserInviteParamSchema,
  VideoArticleSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .post(
    '/api/admin/users',
    describeRoute({
      description:
        'This endpoint allows the client to trigger an invitation to the provided email address.\n\n        It requires a token from a user with `super_admin` privileges.',
      operationId: 'postAdminUsersCreate',
      responses: {
        '200': { description: 'Successful' },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
        '422': {
          content: {
            'application/json': {
              example: { error: 'param is missing or the value is empty: email', status: 422 },
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Invite a User',
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(UserInviteParamSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of articles.\n\n"Articles" are all the posts that users create on DEV that typically\nshow up in the feed. They can be a blog post, a discussion question,\na help thread etc. but is referred to as article within the code.\n\nBy default it will return featured, published articles ordered\nby descending popularity.\n\nIt supports pagination, each page will contain `30` articles by default.',
      operationId: 'getArticles',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  canonical_url:
                    'http://localhost:3000/username387/the-winds-twelve-quarters175-p58',
                  collection_id: null,
                  comments_count: 0,
                  cover_image:
                    'http://localhost:3000/assets/10-56ac1726da8a3bcbe4f93b48752287ea41bb79199cd8a8a61a9e4280ce9ae5b8.png',
                  created_at: '2023-02-27T10:58:04Z',
                  crossposted_at: null,
                  description:
                    'Iphone yr etsy goth skateboard sustainable twee direct trade. Freegan cardigan +1 twee blog gastropub...',
                  edited_at: null,
                  flare_tag: {
                    bg_color_hex: '#000000',
                    name: 'discuss',
                    text_color_hex: '#ffffff',
                  },
                  id: 610,
                  last_comment_at: '2023-02-27T10:58:04Z',
                  organization: {
                    name: "O'Connell, Bosco and Skiles",
                    profile_image:
                      '/uploads/organization/profile_image/72/0ac6f538-133b-4535-a194-9762e9953ed2.png',
                    profile_image_90:
                      '/uploads/organization/profile_image/72/0ac6f538-133b-4535-a194-9762e9953ed2.png',
                    slug: 'org70',
                    username: 'org70',
                  },
                  path: '/username387/the-winds-twelve-quarters175-p58',
                  positive_reactions_count: 0,
                  public_reactions_count: 0,
                  published_at: '2023-02-27T10:58:04Z',
                  published_timestamp: '2023-02-27T10:58:04Z',
                  readable_publish_date: 'Feb 27',
                  reading_time_minutes: 1,
                  slug: 'the-winds-twelve-quarters175-p58',
                  social_image:
                    'http://localhost:3000/assets/10-56ac1726da8a3bcbe4f93b48752287ea41bb79199cd8a8a61a9e4280ce9ae5b8.png',
                  tag_list: ['discuss'],
                  tags: 'discuss',
                  title: "The Wind's Twelve Quarters175",
                  type_of: 'article',
                  url: 'http://localhost:3000/username387/the-winds-twelve-quarters175-p58',
                  user: {
                    github_username: 'github387',
                    name: 'Boyce "Jimmy" \\:/ Ledner',
                    profile_image:
                      '/uploads/user/profile_image/823/265a22f6-a63a-4bae-9f3f-6a5d8d046de5.jpeg',
                    profile_image_90:
                      '/uploads/user/profile_image/823/265a22f6-a63a-4bae-9f3f-6a5d8d046de5.jpeg',
                    twitter_username: 'twitter387',
                    user_id: 823,
                    username: 'username387',
                    website_url: null,
                  },
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleIndexSchema))),
            },
          },
          description: 'A List of Articles',
        },
      },
      security: [],
      summary: 'Published articles',
      tags: ['articles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tag: Type.Optional(Type.String()),
          tags: Type.Optional(Type.String()),
          tags_exclude: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          state: Type.Optional(
            Type.Union([Type.Literal('fresh'), Type.Literal('rising'), Type.Literal('all')]),
          ),
          top: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          collection_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/articles',
    describeRoute({
      description:
        'This endpoint allows the client to create a new article.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.',
      operationId: 'createArticle',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                body_html: '<p><strong>New</strong> body for the article</p>\n\n',
                body_markdown: '**New** body for the article',
                canonical_url:
                  'https://dev.to/fdocr/headless-chrome-dual-mode-tests-for-ruby-on-rails-4p6g',
                collection_id: 16,
                comments_count: 0,
                cover_image: 'https://thepracticaldev.s3.amazonaws.com/i/5wfo25724gzgk5e5j50g.jpg',
                created_at: '2023-02-27T10:58:03Z',
                crossposted_at: null,
                description: 'New post example',
                edited_at: null,
                id: 607,
                last_comment_at: '2023-02-27T10:58:03Z',
                path: '/username383/new-article-1j5a',
                positive_reactions_count: 0,
                public_reactions_count: 0,
                published_at: '2023-02-27T10:58:03Z',
                published_timestamp: '2023-02-27T10:58:03Z',
                readable_publish_date: 'Feb 27',
                reading_time_minutes: 1,
                slug: 'new-article-1j5a',
                social_image: 'https://thepracticaldev.s3.amazonaws.com/i/5wfo25724gzgk5e5j50g.jpg',
                tag_list: '',
                tags: [],
                title: 'New article',
                type_of: 'article',
                url: 'http://localhost:3000/username383/new-article-1j5a',
                user: {
                  github_username: 'github383',
                  name: 'King "Kurtis" \\:/ Hilpert',
                  profile_image:
                    '/uploads/user/profile_image/819/8d11e7ba-593a-4192-8977-14b323d77018.jpeg',
                  profile_image_90:
                    '/uploads/user/profile_image/819/8d11e7ba-593a-4192-8977-14b323d77018.jpeg',
                  twitter_username: 'twitter383',
                  user_id: 819,
                  username: 'username383',
                  website_url: null,
                },
              },
            },
          },
          description: 'An Article',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
        '422': {
          content: {
            'application/json': {
              example: { error: 'param is missing or the value is empty: article', status: 422 },
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Publish article',
      tags: ['articles'],
    }),
    validator('json', toStandardSchemaV1(ArticleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/latest',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of articles. ordered by descending publish date.\n\nIt supports pagination, each page will contain 30 articles by default.',
      operationId: 'getLatestArticles',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  canonical_url: 'http://localhost:3000/username390/absalom-absalom178-4a5e',
                  collection_id: null,
                  comments_count: 0,
                  cover_image:
                    'http://localhost:3000/assets/24-377bc0861a9a539e8d1875ea9d4eea9e0226d93e1b6e9317e0c73c754699cc14.png',
                  created_at: '2023-02-27T10:58:04Z',
                  crossposted_at: null,
                  description:
                    'Sartorial photo booth muggle magic chambray occupy umami leggings. Celiac pug paleo yolo...',
                  edited_at: null,
                  flare_tag: {
                    bg_color_hex: '#000000',
                    name: 'discuss',
                    text_color_hex: '#ffffff',
                  },
                  id: 613,
                  last_comment_at: '2023-02-27T10:58:04Z',
                  path: '/username390/absalom-absalom178-4a5e',
                  positive_reactions_count: 0,
                  public_reactions_count: 0,
                  published_at: '2023-02-27T10:58:04Z',
                  published_timestamp: '2023-02-27T10:58:04Z',
                  readable_publish_date: 'Feb 27',
                  reading_time_minutes: 1,
                  slug: 'absalom-absalom178-4a5e',
                  social_image:
                    'http://localhost:3000/assets/24-377bc0861a9a539e8d1875ea9d4eea9e0226d93e1b6e9317e0c73c754699cc14.png',
                  tag_list: ['javascript', 'html', 'discuss'],
                  tags: 'javascript, html, discuss',
                  title: 'Absalom, Absalom!178',
                  type_of: 'article',
                  url: 'http://localhost:3000/username390/absalom-absalom178-4a5e',
                  user: {
                    github_username: 'github390',
                    name: 'Samantha "Clemencia" \\:/ Kemmer',
                    profile_image:
                      '/uploads/user/profile_image/826/dd79a3c7-6da2-4138-ac15-fab1628b409d.jpeg',
                    profile_image_90:
                      '/uploads/user/profile_image/826/dd79a3c7-6da2-4138-ac15-fab1628b409d.jpeg',
                    twitter_username: 'twitter390',
                    user_id: 826,
                    username: 'username390',
                    website_url: null,
                  },
                },
                {
                  canonical_url: 'http://localhost:3000/username389/if-not-now-when177-4iin',
                  collection_id: null,
                  comments_count: 0,
                  cover_image:
                    'http://localhost:3000/assets/2-1a96ae446ded018b65b215cce3aecc40a00e701642da521fdd6edd3c593ff6c1.png',
                  created_at: '2023-02-27T10:58:04Z',
                  crossposted_at: null,
                  description:
                    "Master taxidermy yuccie polaroid tousled 90's street. Green juice helvetica chartreuse listicle banh...",
                  edited_at: null,
                  flare_tag: {
                    bg_color_hex: '#000000',
                    name: 'discuss',
                    text_color_hex: '#ffffff',
                  },
                  id: 612,
                  last_comment_at: '2023-02-27T10:58:04Z',
                  path: '/username389/if-not-now-when177-4iin',
                  positive_reactions_count: 0,
                  public_reactions_count: 0,
                  published_at: '2023-02-27T10:58:04Z',
                  published_timestamp: '2023-02-27T10:58:04Z',
                  readable_publish_date: 'Feb 27',
                  reading_time_minutes: 1,
                  slug: 'if-not-now-when177-4iin',
                  social_image:
                    'http://localhost:3000/assets/2-1a96ae446ded018b65b215cce3aecc40a00e701642da521fdd6edd3c593ff6c1.png',
                  tag_list: ['javascript', 'html', 'discuss'],
                  tags: 'javascript, html, discuss',
                  title: 'If Not Now, When?177',
                  type_of: 'article',
                  url: 'http://localhost:3000/username389/if-not-now-when177-4iin',
                  user: {
                    github_username: 'github389',
                    name: 'Brianna "Gabriel" \\:/ Mante',
                    profile_image:
                      '/uploads/user/profile_image/825/3bf3e66f-9268-4e22-89d9-431e0a5fa9dc.jpeg',
                    profile_image_90:
                      '/uploads/user/profile_image/825/3bf3e66f-9268-4e22-89d9-431e0a5fa9dc.jpeg',
                    twitter_username: 'twitter389',
                    user_id: 825,
                    username: 'username389',
                    website_url: null,
                  },
                },
                {
                  canonical_url: 'http://localhost:3000/username388/have-his-carcase176-1phd',
                  collection_id: null,
                  comments_count: 0,
                  cover_image:
                    'http://localhost:3000/assets/24-377bc0861a9a539e8d1875ea9d4eea9e0226d93e1b6e9317e0c73c754699cc14.png',
                  created_at: '2023-02-27T10:58:04Z',
                  crossposted_at: null,
                  description:
                    "Salvia sartorial carry you probably haven't heard of them try-hard dreamcatcher meggings 8-bit....",
                  edited_at: null,
                  flare_tag: {
                    bg_color_hex: '#000000',
                    name: 'discuss',
                    text_color_hex: '#ffffff',
                  },
                  id: 611,
                  last_comment_at: '2023-02-27T10:58:04Z',
                  path: '/username388/have-his-carcase176-1phd',
                  positive_reactions_count: 0,
                  public_reactions_count: 0,
                  published_at: '2023-02-27T10:58:04Z',
                  published_timestamp: '2023-02-27T10:58:04Z',
                  readable_publish_date: 'Feb 27',
                  reading_time_minutes: 1,
                  slug: 'have-his-carcase176-1phd',
                  social_image:
                    'http://localhost:3000/assets/24-377bc0861a9a539e8d1875ea9d4eea9e0226d93e1b6e9317e0c73c754699cc14.png',
                  tag_list: ['javascript', 'html', 'discuss'],
                  tags: 'javascript, html, discuss',
                  title: 'Have His Carcase176',
                  type_of: 'article',
                  url: 'http://localhost:3000/username388/have-his-carcase176-1phd',
                  user: {
                    github_username: 'github388',
                    name: 'Leeanna "Miles" \\:/ Hills',
                    profile_image:
                      '/uploads/user/profile_image/824/50463451-9323-40fc-b439-c7df125a27fa.jpeg',
                    profile_image_90:
                      '/uploads/user/profile_image/824/50463451-9323-40fc-b439-c7df125a27fa.jpeg',
                    twitter_username: 'twitter388',
                    user_id: 824,
                    username: 'username388',
                    website_url: null,
                  },
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleIndexSchema))),
            },
          },
          description: 'A List of Articles',
        },
      },
      security: [],
      summary: 'Published articles sorted by published date',
      tags: ['articles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserArticles',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [],
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleIndexSchema))),
            },
          },
          description: "A List of the authenticated user's Articles",
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
      },
      summary: "User's articles",
      tags: ['articles', 'users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me/all',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of all articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nIt will return both published and unpublished articles with pagination.\n\nUnpublished articles will be at the top of the list in reverse chronological creation order. Published articles will follow in reverse chronological publication order.\n\nBy default a page will contain 30 articles.',
      operationId: 'getUserAllArticles',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [],
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleIndexSchema))),
            },
          },
          description: "A List of the authenticated user's Articles",
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
      },
      summary: "User's all articles",
      tags: ['articles', 'users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me/published',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserPublishedArticles',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [],
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleIndexSchema))),
            },
          },
          description: "A List of the authenticated user's Articles",
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
      },
      summary: "User's published articles",
      tags: ['articles', 'users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/me/unpublished',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of unpublished articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nUnpublished articles will be in reverse chronological creation order.\n\nIt will return unpublished articles with pagination. By default a page will contain 30 articles.',
      operationId: 'getUserUnpublishedArticles',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [],
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleIndexSchema))),
            },
          },
          description: "A List of the authenticated user's Articles",
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
      },
      summary: "User's unpublished articles",
      tags: ['articles', 'users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/:id',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a single published article given its `id`.',
      operationId: 'getArticleById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                body_html:
                  '<p>Banjo carry cray vhs swag. Whatever celiac quinoa pabst chillwave. Vice pickled park lumbersexual salvia synth. Blog etsy austin mustache.</p>\n\n<p>Biodiesel forage street thundercats deep v.</p>\n\n',
                body_markdown:
                  '---\ntitle: Cover Her Face179\npublished: true\ntags: discuss\ndate: \nseries: \ncanonical_url: \n\n---\n\nBanjo carry cray vhs swag. Whatever celiac quinoa pabst chillwave. Vice pickled park lumbersexual salvia synth. Blog etsy austin mustache.\n\n\nBiodiesel forage street thundercats deep v.\n\n',
                canonical_url: 'http://localhost:3000/username391/cover-her-face179-4gbc',
                collection_id: null,
                comments_count: 0,
                cover_image:
                  'http://localhost:3000/assets/2-1a96ae446ded018b65b215cce3aecc40a00e701642da521fdd6edd3c593ff6c1.png',
                created_at: '2023-02-27T10:58:04Z',
                crossposted_at: null,
                description:
                  'Banjo carry cray vhs swag. Whatever celiac quinoa pabst chillwave. Vice pickled park lumbersexual...',
                edited_at: null,
                flare_tag: { bg_color_hex: '#000000', name: 'discuss', text_color_hex: '#ffffff' },
                id: 614,
                last_comment_at: '2023-02-27T10:58:04Z',
                path: '/username391/cover-her-face179-4gbc',
                positive_reactions_count: 0,
                public_reactions_count: 0,
                published_at: '2023-02-27T10:58:04Z',
                published_timestamp: '2023-02-27T10:58:04Z',
                readable_publish_date: 'Feb 27',
                reading_time_minutes: 1,
                slug: 'cover-her-face179-4gbc',
                social_image:
                  'http://localhost:3000/assets/2-1a96ae446ded018b65b215cce3aecc40a00e701642da521fdd6edd3c593ff6c1.png',
                tag_list: 'discuss',
                tags: ['discuss'],
                title: 'Cover Her Face179',
                type_of: 'article',
                url: 'http://localhost:3000/username391/cover-her-face179-4gbc',
                user: {
                  github_username: 'github391',
                  name: 'Von "Joan" \\:/ Swaniawski',
                  profile_image:
                    '/uploads/user/profile_image/827/90d87f32-bafb-49f5-8001-c7f1146a84f8.jpeg',
                  profile_image_90:
                    '/uploads/user/profile_image/827/90d87f32-bafb-49f5-8001-c7f1146a84f8.jpeg',
                  twitter_username: 'twitter391',
                  user_id: 827,
                  username: 'username391',
                  website_url: null,
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'An Article',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Article Not Found',
        },
      },
      security: [],
      summary: 'Published article by id',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/articles/:id',
    describeRoute({
      description:
        'This endpoint allows the client to update an existing article.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.',
      operationId: 'updateArticle',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                body_html: '<p><strong>New</strong> body for the article</p>\n\n',
                body_markdown: '**New** body for the article',
                canonical_url: 'http://localhost:3000/username392/nectar-in-a-sieve180-51j6',
                collection_id: null,
                comments_count: 0,
                cover_image:
                  'http://localhost:3000/assets/16-77521848e7b5fcc073ac3e0bb004826e97f737238194e4c79330f662cc946ab2.png',
                created_at: '2023-02-27T10:58:04Z',
                crossposted_at: null,
                description:
                  'Humblebrag brooklyn master 3 wolf moon small batch thundercats typewriter chia. Gluten-free direct...',
                edited_at: '2023-02-27T10:58:04Z',
                id: 615,
                last_comment_at: '2023-02-27T10:58:04Z',
                path: '/username392/nectar-in-a-sieve180-51j6',
                positive_reactions_count: 0,
                public_reactions_count: 0,
                published_at: '2023-02-27T10:58:04Z',
                published_timestamp: '2023-02-27T10:58:04Z',
                readable_publish_date: 'Feb 27',
                reading_time_minutes: 1,
                slug: 'nectar-in-a-sieve180-51j6',
                social_image:
                  'http://localhost:3000/assets/16-77521848e7b5fcc073ac3e0bb004826e97f737238194e4c79330f662cc946ab2.png',
                tag_list: '',
                tags: [],
                title: 'Nectar in a Sieve180',
                type_of: 'article',
                url: 'http://localhost:3000/username392/nectar-in-a-sieve180-51j6',
                user: {
                  github_username: 'github392',
                  name: 'Lyndon "Kaley" \\:/ Torphy',
                  profile_image:
                    '/uploads/user/profile_image/828/bd640b77-6394-4cf5-8d72-646c8ef542d5.jpeg',
                  profile_image_90:
                    '/uploads/user/profile_image/828/bd640b77-6394-4cf5-8d72-646c8ef542d5.jpeg',
                  twitter_username: 'twitter392',
                  user_id: 828,
                  username: 'username392',
                  website_url: null,
                },
              },
            },
          },
          description: 'An Article',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Article Not Found',
        },
        '422': {
          content: {
            'application/json': {
              example: { error: 'param is missing or the value is empty: article', status: 422 },
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Update an article by id',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ArticleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/articles/:id/unpublish',
    describeRoute({
      description:
        "This endpoint allows the client to unpublish an article.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThe article will be unpublished and will no longer be visible to the public. It will remain\nin the database and will set back to draft status on the author's posts dashboard. Any\nnotifications associated with the article will be deleted. Any comments on the article\nwill remain.",
      operationId: 'unpublishArticle',
      responses: {
        '204': { description: 'Article successfully unpublished' },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Article Not Found',
        },
      },
      summary: 'Unpublish an article',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ note: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/articles/:username/:slug',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a single published article given its `path`.',
      operationId: 'getArticleByPath',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                body_html:
                  '<p>Synth tote bag venmo vice hoodie disrupt bitters mixtape. Fashion axe goth shoreditch kogi loko literally.</p>\n\n<p>Franzen ramps forage wayfarers thundercats put a bird on it loko.</p>\n\n',
                body_markdown:
                  '---\ntitle: The Line of Beauty183\npublished: true\ntags: discuss\ndate: \nseries: \ncanonical_url: \n\n---\n\nSynth tote bag venmo vice hoodie disrupt bitters mixtape. Fashion axe goth shoreditch kogi loko literally.\n\n\nFranzen ramps forage wayfarers thundercats put a bird on it loko.\n\n',
                canonical_url: 'http://localhost:3000/username396/the-line-of-beauty183-33nj',
                collection_id: null,
                comments_count: 0,
                cover_image:
                  'http://localhost:3000/assets/3-93b6b57b5a6115cffe5d63d29a22825eb9e65f647bfef57a88244bc2b98186f0.png',
                created_at: '2023-02-27T10:58:04Z',
                crossposted_at: null,
                description:
                  'Synth tote bag venmo vice hoodie disrupt bitters mixtape. Fashion axe goth shoreditch kogi loko...',
                edited_at: null,
                flare_tag: { bg_color_hex: '#000000', name: 'discuss', text_color_hex: '#ffffff' },
                id: 618,
                last_comment_at: '2023-02-27T10:58:04Z',
                path: '/username396/the-line-of-beauty183-33nj',
                positive_reactions_count: 0,
                public_reactions_count: 0,
                published_at: '2023-02-27T10:58:04Z',
                published_timestamp: '2023-02-27T10:58:04Z',
                readable_publish_date: 'Feb 27',
                reading_time_minutes: 1,
                slug: 'the-line-of-beauty183-33nj',
                social_image:
                  'http://localhost:3000/assets/3-93b6b57b5a6115cffe5d63d29a22825eb9e65f647bfef57a88244bc2b98186f0.png',
                tag_list: 'discuss',
                tags: ['discuss'],
                title: 'The Line of Beauty183',
                type_of: 'article',
                url: 'http://localhost:3000/username396/the-line-of-beauty183-33nj',
                user: {
                  github_username: 'github396',
                  name: 'Danial "Charles" \\:/ Grant',
                  profile_image:
                    '/uploads/user/profile_image/832/80339e58-8c50-4c64-b8a5-0ae9d3bf6d2d.jpeg',
                  profile_image_90:
                    '/uploads/user/profile_image/832/80339e58-8c50-4c64-b8a5-0ae9d3bf6d2d.jpeg',
                  twitter_username: 'twitter396',
                  user_id: 832,
                  username: 'username396',
                  website_url: null,
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'An Article',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Article Not Found',
        },
      },
      security: [],
      summary: 'Published article by path',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ username: Type.String(), slug: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve all comments belonging to an article or podcast episode as threaded conversations.\n\nIt will return the all top level comments with their nested comments as threads. See the format specification for further details.',
      operationId: 'getCommentsByArticleId',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  body_html:
                    '<p>Tumblr organic put a bird on it everyday mustache typewriter pug.</p>\n\n',
                  children: [],
                  created_at: '2023-02-27T10:58:05Z',
                  id_code: '60',
                  type_of: 'comment',
                  user: {
                    github_username: 'github410',
                    name: 'Dwight "Pedro" \\:/ Parker',
                    profile_image:
                      '/uploads/user/profile_image/846/8af90bef-f000-41c1-a90f-0e364c163a8a.jpeg',
                    profile_image_90:
                      '/uploads/user/profile_image/846/8af90bef-f000-41c1-a90f-0e364c163a8a.jpeg',
                    twitter_username: 'twitter410',
                    user_id: 846,
                    username: 'username410',
                    website_url: null,
                  },
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(CommentSchema))),
            },
          },
          description: 'A List of Comments',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Resource Not Found',
        },
      },
      security: [],
      summary: 'Comments',
      tags: ['comments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ a_id: Type.Optional(Type.String()), p_id: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments/:id',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a comment as well as his descendants comments.\n\n  It will return the required comment (the root) with its nested descendants as a thread.\n\n  See the format specification for further details.',
      operationId: 'getCommentById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                body_html:
                  '<p>Farm-to-table park banjo. Cronut gentrify farm-to-table. Salvia distillery letterpress deep v keffiyeh kickstarter thundercats cray.</p>\n\n',
                children: [],
                created_at: '2023-02-27T10:58:05Z',
                id_code: '62',
                type_of: 'comment',
                user: {
                  github_username: 'github414',
                  name: 'Gilbert "Alverta" \\:/ Schroeder',
                  profile_image:
                    '/uploads/user/profile_image/850/6976f67a-4df7-4ed1-967f-0a3ea0d52670.jpeg',
                  profile_image_90:
                    '/uploads/user/profile_image/850/6976f67a-4df7-4ed1-967f-0a3ea0d52670.jpeg',
                  twitter_username: 'twitter414',
                  user_id: 850,
                  username: 'username414',
                  website_url: null,
                },
              },
            },
          },
          description: 'A List of the Comments',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Comment Not Found',
        },
      },
      security: [],
      summary: 'Comment by id',
      tags: ['comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/display_ads',
    describeRoute({
      description: 'This endpoint allows the client to retrieve a list of all display ads.',
      responses: {
        '200': { content: { 'application/json': { example: [] } }, description: 'successful' },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
      },
      summary: 'display ads',
      tags: ['display ads'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/display_ads',
    describeRoute({
      description: 'This endpoint allows the client to create a new display ad.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                approved: true,
                body_markdown: "# Hi, this is ad\nYep, it's an ad",
                cached_tag_list: '',
                clicks_count: 0,
                created_at: '2023-02-27T21:58:05.881+11:00',
                creator_id: null,
                display_to: 'all',
                id: 10,
                impressions_count: 0,
                name: 'Example Ad',
                organization_id: null,
                placement_area: 'post_comments',
                processed_html:
                  '<h1>  <a href="#hi-this-is-ad" class="anchor">  </a>  Hi, this is ad</h1><p>Yep, it\'s an ad</p>',
                published: true,
                success_rate: 0,
                tag_list: '',
                type_of: 'in_house',
                updated_at: '2023-02-27T21:58:05.881+11:00',
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                approved: true,
                body_markdown: "# Hi, this is ad\nYep, it's an ad",
                cached_tag_list: null,
                clicks_count: 0,
                created_at: null,
                creator_id: null,
                display_to: 'all',
                id: null,
                impressions_count: 0,
                name: 'Example Ad',
                organization_id: null,
                placement_area: 'moon',
                processed_html: null,
                published: true,
                success_rate: 0,
                tag_list: null,
                type_of: 'in_house',
                updated_at: null,
              },
            },
          },
          description: 'unprocessable',
        },
      },
      summary: 'display ads',
      tags: ['display ads'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          approved: Type.Optional(
            Type.Boolean({
              description: 'Ad must be both published and approved to be in rotation',
            }),
          ),
          body_markdown: Type.String({
            description: 'The text (in markdown) of the ad (required)',
          }),
          creator_id: Type.Optional(
            Type.Integer({ description: 'Identifies the user who created the ad.' }),
          ),
          display_to: Type.Optional(
            Type.Union(
              [Type.Literal('all'), Type.Literal('logged_in'), Type.Literal('logged_out')],
              {
                description: 'Potentially limits visitors to whom the ad is visible',
                default: 'all',
              },
            ),
          ),
          name: Type.String({
            description: 'For internal use, helps distinguish ads from one another',
          }),
          organization_id: Type.Optional(
            Type.Integer({ description: 'Identifies the organization to which the ad belongs' }),
          ),
          placement_area: Type.Union(
            [
              Type.Literal('sidebar_left'),
              Type.Literal('sidebar_left_2'),
              Type.Literal('sidebar_right'),
              Type.Literal('post_sidebar'),
              Type.Literal('post_comments'),
            ],
            { description: 'Identifies which area of site layout the ad can appear in' },
          ),
          published: Type.Optional(
            Type.Boolean({
              description: 'Ad must be both published and approved to be in rotation',
            }),
          ),
          tag_list: Type.Optional(
            Type.String({
              description: 'Tags on which this ad can be displayed (blank is all/any tags)',
            }),
          ),
          type_of: Type.Optional(
            Type.Union(
              [Type.Literal('in_house'), Type.Literal('community'), Type.Literal('external')],
              {
                description:
                  "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
                default: 'in_house',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/display_ads/:id',
    describeRoute({
      description: 'This endpoint allows the client to retrieve a single display ad, via its id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                approved: false,
                body_markdown: 'Hello _hey_ Hey hey 9',
                cached_tag_list: '',
                clicks_count: 0,
                created_at: '2023-02-27T21:58:06.000+11:00',
                creator_id: null,
                display_to: 'all',
                id: 11,
                impressions_count: 0,
                name: 'Display Ad 11',
                organization_id: 73,
                placement_area: 'sidebar_left',
                processed_html: '<p>Hello <em>hey</em> Hey hey 9</p>',
                published: false,
                success_rate: 0,
                tag_list: '',
                type_of: 'in_house',
                updated_at: '2023-02-27T21:58:06.003+11:00',
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Unknown DisplayAd ID',
        },
      },
      summary: 'display ad',
      tags: ['display ads'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/display_ads/:id',
    describeRoute({
      description:
        'This endpoint allows the client to update the attributes of a single display ad, via its id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                approved: false,
                body_markdown: 'Hello _hey_ Hey hey 10',
                cached_tag_list: '',
                clicks_count: 0,
                created_at: '2023-02-27T21:58:06.134+11:00',
                creator_id: null,
                display_to: 'all',
                id: 12,
                impressions_count: 0,
                name: 'Display Ad 12',
                organization_id: 74,
                placement_area: 'sidebar_left',
                processed_html: '<p>Hello <em>hey</em> Hey hey 10</p>',
                published: false,
                success_rate: 0,
                tag_list: '',
                type_of: 'in_house',
                updated_at: '2023-02-27T21:58:06.137+11:00',
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'not found',
        },
      },
      summary: 'display ads',
      tags: ['display ads'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          approved: Type.Optional(
            Type.Boolean({
              description: 'Ad must be both published and approved to be in rotation',
            }),
          ),
          body_markdown: Type.String({
            description: 'The text (in markdown) of the ad (required)',
          }),
          creator_id: Type.Optional(
            Type.Integer({ description: 'Identifies the user who created the ad.' }),
          ),
          display_to: Type.Optional(
            Type.Union(
              [Type.Literal('all'), Type.Literal('logged_in'), Type.Literal('logged_out')],
              {
                description: 'Potentially limits visitors to whom the ad is visible',
                default: 'all',
              },
            ),
          ),
          name: Type.String({
            description: 'For internal use, helps distinguish ads from one another',
          }),
          organization_id: Type.Optional(
            Type.Integer({
              description:
                "Identifies the organization to which the ad belongs, required for 'community' type ads",
            }),
          ),
          placement_area: Type.Union(
            [
              Type.Literal('sidebar_left'),
              Type.Literal('sidebar_left_2'),
              Type.Literal('sidebar_right'),
              Type.Literal('post_sidebar'),
              Type.Literal('post_comments'),
            ],
            { description: 'Identifies which area of site layout the ad can appear in' },
          ),
          published: Type.Optional(
            Type.Boolean({
              description: 'Ad must be both published and approved to be in rotation',
            }),
          ),
          tag_list: Type.Optional(
            Type.String({
              description: 'Tags on which this ad can be displayed (blank is all/any tags)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/display_ads/:id/unpublish',
    describeRoute({
      description:
        'This endpoint allows the client to remove a display ad from rotation by un-publishing it.',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'not found',
        },
      },
      summary: 'unpublish',
      tags: ['display ads'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/followers/users',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of the followers they have.\n        "Followers" are users that are following other users on the website.\n        It supports pagination, each page will contain 80 followers by default.',
      operationId: 'getFollowers',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  created_at: '2023-02-27T10:58:06Z',
                  id: 7,
                  name: 'Benjamin "Sol" \\:/ Senger',
                  path: '/username435',
                  profile_image:
                    '/uploads/user/profile_image/871/51d055b1-32e3-4ccd-878a-a63e0ab5f69b.jpeg',
                  type_of: 'user_follower',
                  user_id: 871,
                  username: 'username435',
                },
                {
                  created_at: '2023-02-27T10:58:06Z',
                  id: 6,
                  name: 'Christin "Anthony" \\:/ Metz',
                  path: '/username433',
                  profile_image:
                    '/uploads/user/profile_image/869/8ba1b0fb-ed63-4d36-a21d-11615b8e42d0.jpeg',
                  type_of: 'user_follower',
                  user_id: 869,
                  username: 'username433',
                },
              ],
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.Optional(Type.Integer()),
                        name: Type.Optional(Type.String({ description: "The follower's name" })),
                        path: Type.Optional(
                          Type.String({ description: "A path to the follower's profile" }),
                        ),
                        profile_image: Type.Optional(
                          Type.String({ description: 'Profile image (640x640)' }),
                        ),
                        type_of: Type.Optional(
                          Type.String({ description: 'user_follower by default' }),
                        ),
                        user_id: Type.Optional(
                          Type.Integer({ description: "The follower's user id" }),
                        ),
                      },
                      { description: 'A follower' },
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'A List of followers',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
      },
      summary: 'Followers',
      tags: ['followers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/follows/tags',
    describeRoute({
      description: 'This endpoint allows the client to retrieve a list of the tags they follow.',
      operationId: 'getFollowedTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { id: 1220, name: 'tag3', points: 1 },
                { id: 1221, name: 'tag4', points: 1 },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(FollowedTagSchema))),
            },
          },
          description: 'A List of followed tags',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
      },
      summary: 'Followed Tags',
      tags: ['followed_tags', 'tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:username',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a single organization by their username',
      operationId: 'getOrganization',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                github_username: 'org217',
                id: 79,
                joined_at: '2023-02-27T10:58:06Z',
                location: null,
                name: 'Beatty Inc',
                profile_image:
                  '/uploads/organization/profile_image/79/a1244f11-60ba-4f71-8c00-4e3f29ddf7f3.png',
                story: null,
                summary:
                  'Stumptown schlitz umami try-hard blog mumblecore. Typewriter 8-bit five dollar toast neutra locavore put a bird on it farm-to-table tilde.',
                tag_line: null,
                tech_stack: null,
                twitter_username: 'org8840',
                type_of: 'organization',
                url: 'http://spinka-armstrong.com/hollis',
                username: 'org77',
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'An Organization',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Not Found',
        },
      },
      security: [],
      summary: 'An organization',
      tags: ['organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:username/articles',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of Articles belonging to the organization\n\nIt supports pagination, each page will contain `30` users by default.',
      operationId: 'getOrgArticles',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  canonical_url: 'http://localhost:3000/org81/postern-of-fate195-51k4',
                  collection_id: null,
                  comments_count: 0,
                  cover_image:
                    'http://localhost:3000/assets/12-f9d673ae4ff98002f782ab82c641f2f26673be728e8f5409bea83f2d1de15323.png',
                  created_at: '2023-02-27T10:58:07Z',
                  crossposted_at: null,
                  description:
                    'Tilde master jean shorts farm-to-table yuccie. Poutine freegan semiotics. Cronut tacos post-ironic...',
                  edited_at: null,
                  id: 630,
                  last_comment_at: '2023-02-27T10:58:07Z',
                  organization: {
                    name: 'Schaden-Fritsch',
                    profile_image:
                      '/uploads/organization/profile_image/83/8d2996b4-f9fb-4947-aea3-17898ab9d7ec.png',
                    profile_image_90:
                      '/uploads/organization/profile_image/83/8d2996b4-f9fb-4947-aea3-17898ab9d7ec.png',
                    slug: 'org81',
                    username: 'org81',
                  },
                  path: '/org81/postern-of-fate195-51k4',
                  positive_reactions_count: 0,
                  public_reactions_count: 0,
                  published_at: '2023-02-27T10:58:07Z',
                  published_timestamp: '2023-02-27T10:58:07Z',
                  readable_publish_date: 'Feb 27',
                  reading_time_minutes: 1,
                  slug: 'postern-of-fate195-51k4',
                  social_image:
                    'http://localhost:3000/assets/12-f9d673ae4ff98002f782ab82c641f2f26673be728e8f5409bea83f2d1de15323.png',
                  tag_list: ['javascript', 'html', 'discuss'],
                  tags: 'javascript, html, discuss',
                  title: 'Postern of Fate195',
                  type_of: 'article',
                  url: 'http://localhost:3000/org81/postern-of-fate195-51k4',
                  user: {
                    github_username: 'github453',
                    name: 'Rowena "Zack" \\:/ Howell',
                    profile_image:
                      '/uploads/user/profile_image/889/9d1a2834-1117-4f0d-9e87-aa4f3d3dc525.jpeg',
                    profile_image_90:
                      '/uploads/user/profile_image/889/9d1a2834-1117-4f0d-9e87-aa4f3d3dc525.jpeg',
                    twitter_username: 'twitter453',
                    user_id: 889,
                    username: 'username453',
                    website_url: null,
                  },
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleIndexSchema))),
            },
          },
          description: "An Organization's Articles",
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Not Found',
        },
      },
      security: [],
      summary: "Organization's Articles",
      tags: ['organizations', 'articles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:username/users',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of users belonging to the organization\n\nIt supports pagination, each page will contain `30` users by default.',
      operationId: 'getOrgUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  github_username: 'github445',
                  id: 881,
                  joined_at: 'Feb 27, 2023',
                  location: null,
                  name: 'Jeromy "Spencer" \\:/ VonRueden',
                  profile_image:
                    '/uploads/user/profile_image/881/66c7cfc8-df38-4758-aad0-3d8b6b225a35.jpeg',
                  summary: null,
                  twitter_username: 'twitter445',
                  type_of: 'user',
                  username: 'username445',
                  website_url: null,
                },
                {
                  github_username: 'github446',
                  id: 882,
                  joined_at: 'Feb 27, 2023',
                  location: null,
                  name: 'Annabel "Tisa" \\:/ Rogahn',
                  profile_image:
                    '/uploads/user/profile_image/882/9cc02e02-adbb-4735-85bf-5f336714bb18.jpeg',
                  summary: null,
                  twitter_username: 'twitter446',
                  type_of: 'user',
                  username: 'username446',
                  website_url: null,
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: "An Organization's users",
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Not Found',
        },
      },
      security: [],
      summary: "Organization's users",
      tags: ['organizations', 'users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pages',
    describeRoute({
      description: 'This endpoint allows the client to retrieve details for all Page objects.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  body_html: null,
                  body_json: null,
                  body_markdown: 'Velit autem nisi distinctio.',
                  description: 'Voluptas ut laboriosam neque.',
                  id: 1,
                  is_top_level_path: false,
                  landing_page: false,
                  processed_html: '<p>Velit autem nisi distinctio.</p>\n\n',
                  slug: 'push_premium',
                  social_image: { url: null },
                  template: 'contained',
                  title: 'This Side of Paradise',
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(PageSchema))),
            },
          },
          description: 'successful',
        },
      },
      security: [],
      summary: 'show details for all pages',
      tags: ['pages'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pages',
    describeRoute({
      description: 'This endpoint allows the client to create a new page.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                body_html: null,
                body_json: null,
                body_markdown: "# Hi, this is a New Page\nYep, it's an a new page",
                description: 'a new page',
                id: 3,
                is_top_level_path: false,
                landing_page: false,
                processed_html:
                  '<h1>\n  <a name="hi-this-is-a-new-page" href="#hi-this-is-a-new-page">\n  </a>\n  Hi, this is a New Page\n</h1>\n\n<p>Yep, it\'s an a new page</p>\n\n',
                slug: 'example1',
                social_image: { url: null },
                template: 'contained',
                title: 'Example Page',
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                body_html: null,
                body_json: null,
                body_markdown: "# Hi, this is a New Page\nYep, it's an a new page",
                description: 'a new page',
                id: null,
                is_top_level_path: false,
                landing_page: false,
                processed_html: null,
                slug: 'example1',
                social_image: { url: null },
                template: 'moon',
                title: 'Example Page',
              },
            },
          },
          description: 'unprocessable',
        },
      },
      summary: 'pages',
      tags: ['pages'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          body_json: Type.Optional(Type.String({ description: 'For JSON pages, the JSON body' })),
          body_markdown: Type.Optional(
            Type.String({ description: 'The text (in markdown) of the ad (required)' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'For internal use, helps similar pages from one another' }),
          ),
          is_top_level_path: Type.Optional(
            Type.Boolean({
              description:
                "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
            }),
          ),
          slug: Type.Optional(
            Type.String({
              description: 'Used to link to this page in URLs, must be unique and URL-safe',
            }),
          ),
          template: Type.Optional(
            Type.Union(
              [
                Type.Literal('contained'),
                Type.Literal('full_within_layout'),
                Type.Literal('nav_bar_included'),
                Type.Literal('json'),
              ],
              {
                description: 'Controls what kind of layout the page is rendered in',
                default: 'contained',
              },
            ),
          ),
          title: Type.Optional(Type.String({ description: 'Title of the page' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pages/:id',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve details for a single Page object, specified by ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                body_html: null,
                body_json: null,
                body_markdown: 'Amet rerum nostrum earum.',
                description: 'Voluptatibus quod dolor dolores.',
                id: 6,
                is_top_level_path: false,
                landing_page: false,
                processed_html: '<p>Amet rerum nostrum earum.</p>\n\n',
                slug: 'satisfaction-scale',
                social_image: { url: null },
                template: 'contained',
                title: 'In a Glass Darkly',
              },
              schema: resolver(toStandardSchemaV1(PageSchema)),
            },
          },
          description: 'successful',
        },
      },
      security: [],
      summary: 'show details for a page',
      tags: ['pages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pages/:id',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve details for a single Page object, specified by ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                body_html: null,
                body_json: null,
                body_markdown: 'Qui sed sit dolorem.',
                description: 'Ut reiciendis qui iste.',
                id: 7,
                is_top_level_path: false,
                landing_page: false,
                processed_html: '<p>Qui sed sit dolorem.</p>\n\n',
                slug: 'corn-premium',
                social_image: { url: null },
                template: 'contained',
                title: 'New Title',
              },
              schema: resolver(toStandardSchemaV1(PageSchema)),
            },
          },
          description: 'successful',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                body_html: null,
                body_json: null,
                body_markdown: 'Dolorum earum quod deleniti.',
                description: 'Sapiente rerum labore est.',
                id: 9,
                is_top_level_path: false,
                landing_page: false,
                processed_html: '<p>Voluptas illo dolorem nisi.</p>\n\n',
                slug: 'seller_arena',
                social_image: { url: null },
                template: 'moon',
                title: 'Dying of the Light',
              },
            },
          },
          description: 'unprocessable',
        },
      },
      summary: 'update details for a page',
      tags: ['pages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pages/:id',
    describeRoute({
      description:
        'This endpoint allows the client to delete a single Page object, specified by ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                body_html: null,
                body_json: null,
                body_markdown: 'In soluta qui odio.',
                description: 'Est molestias eius voluptas.',
                id: 10,
                is_top_level_path: false,
                landing_page: false,
                processed_html: '<p>In soluta qui odio.</p>\n\n',
                slug: 'message-premium',
                social_image: { url: null },
                template: 'contained',
                title: 'The Green Bay Tree',
              },
              schema: resolver(toStandardSchemaV1(PageSchema)),
            },
          },
          description: 'successful',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                __expired: false,
                __sending_message: null,
                doubled_module: { const_name: 'Page', object: 'Page' },
                name: null,
              },
            },
          },
          description: 'unprocessable',
        },
      },
      summary: 'remove a page',
      tags: ['pages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcast_episodes',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of podcast episodes.\n        "Podcast episodes" are episodes belonging to podcasts.\n        It will only return active (reachable) podcast episodes that belong to published podcasts available on the platform, ordered by descending publication date.\n        It supports pagination, each page will contain 30 articles by default.',
      operationId: 'getPodcastEpisodes',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  class_name: 'PodcastEpisode',
                  id: 4,
                  image_url: '/uploads/podcast/image/4/5e637d0a-0446-47a1-a77c-09dd5adaa4b6.jpeg',
                  path: '/codenewbie/slug-4',
                  podcast: {
                    image_url: '/uploads/podcast/image/4/5e637d0a-0446-47a1-a77c-09dd5adaa4b6.jpeg',
                    slug: 'codenewbie',
                    title: 'Delirium Tremens',
                  },
                  title: '20',
                  type_of: 'podcast_episodes',
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(PodcastEpisodeIndexSchema))),
            },
          },
          description: 'A List of Podcast episodes filtered by username',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Unknown Podcast username',
        },
      },
      security: [],
      summary: 'Podcast Episodes',
      tags: ['podcast_episodes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          username: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/profile_images/:username',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a user or organization profile image information by its\n        corresponding username.',
      operationId: 'getProfileImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                image_of: 'user',
                profile_image:
                  '/uploads/user/profile_image/904/b992f4eb-7fca-49a1-b292-d3f9b013d81c.jpeg',
                profile_image_90:
                  '/uploads/user/profile_image/904/b992f4eb-7fca-49a1-b292-d3f9b013d81c.jpeg',
                type_of: 'profile_image',
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'An object containing profile image details',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Resource Not Found',
        },
      },
      summary: 'A Users or organizations profile image',
      tags: ['profile images'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reactions',
    describeRoute({
      description:
        'This endpoint allows the client to create a reaction to a specified reactable (eg, Article, Comment, or User). For examples:\n        * "Like"ing an Article will create a new "like" Reaction from the user for that Articles\n        * "Like"ing that Article a second time will return the previous "like"',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                category: 'like',
                id: 11,
                reactable_id: 634,
                reactable_type: 'Article',
                result: 'none',
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
      },
      summary: 'create reaction',
      tags: ['reactions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          category: Type.Union([
            Type.Literal('like'),
            Type.Literal('unicorn'),
            Type.Literal('exploding_head'),
            Type.Literal('raised_hands'),
            Type.Literal('fire'),
          ]),
          reactable_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          reactable_type: Type.Union([
            Type.Literal('Comment'),
            Type.Literal('Article'),
            Type.Literal('User'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reactions/toggle',
    describeRoute({
      description:
        'This endpoint allows the client to toggle the user\'s reaction to a specified reactable (eg, Article, Comment, or User). For examples:\n        * "Like"ing an Article will create a new "like" Reaction from the user for that Articles\n        * "Like"ing that Article a second time will remove the "like" from the user',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                category: 'like',
                id: 9,
                reactable_id: 632,
                reactable_type: 'Article',
                result: 'create',
              },
            },
          },
          description: 'successful',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'unauthorized',
        },
      },
      summary: 'toggle reaction',
      tags: ['reactions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          category: Type.Union([
            Type.Literal('like'),
            Type.Literal('unicorn'),
            Type.Literal('exploding_head'),
            Type.Literal('raised_hands'),
            Type.Literal('fire'),
          ]),
          reactable_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          reactable_type: Type.Union([
            Type.Literal('Comment'),
            Type.Literal('Article'),
            Type.Literal('User'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/readinglist',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of articles that were saved to a Users readinglist.\n        It supports pagination, each page will contain `30` articles by default',
      operationId: 'getReadinglist',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [],
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleIndexSchema))),
            },
          },
          description: 'A list of articles in the users readinglist',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
      },
      summary: 'Readinglist',
      tags: ['readinglist'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of tags that can be used to tag articles.\n\nIt will return tags ordered by popularity.\n\nIt supports pagination, each page will contain 10 tags by default.',
      operationId: 'getTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { bg_color_hex: null, id: 1254, name: 'tag7', text_color_hex: null },
                { bg_color_hex: null, id: 1253, name: 'tag6', text_color_hex: null },
                { bg_color_hex: null, id: 1252, name: 'tag5', text_color_hex: null },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))),
            },
          },
          description: 'A List of all tags',
        },
      },
      security: [],
      summary: 'Tags',
      tags: ['tags'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/me',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve information about the authenticated user',
      operationId: 'getUserMe',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                github_username: 'github480',
                id: 916,
                joined_at: 'Feb 27, 2023',
                location: null,
                name: 'Dennis "Rodger" \\:/ Gorczany',
                profile_image:
                  '/uploads/user/profile_image/916/fc0d6dd7-6dee-4df6-9720-ac6618f19fd5.jpeg',
                summary: null,
                twitter_username: 'twitter480',
                type_of: 'user',
                username: 'username480',
                website_url: null,
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'successful',
        },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
      },
      summary: 'The authenticated user',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id',
    describeRoute({
      description:
        "This endpoint allows the client to retrieve a single user, either by id\nor by the user's username.\n\nFor complete documentation, see the v0 API docs: https://developers.forem.com/api/v0#tag/users/operation/getUser",
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'successful',
        },
      },
      summary: 'A User',
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/users/:id/suspend',
    describeRoute({
      description:
        "This endpoint allows the client to suspend a user.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThis specified user will be assigned the 'suspended' role. Suspending a user will stop the\nuser from posting new posts and comments. It doesn't delete any of the user's content, just\nprevents them from creating new content while suspended. Users are not notified of their suspension\nin the UI, so if you want them to know about this, you must notify them.",
      operationId: 'suspendUser',
      responses: {
        '204': { description: 'User successfully unpublished' },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Unknown User ID',
        },
      },
      summary: 'Suspend a User',
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/users/:id/unpublish',
    describeRoute({
      description:
        "This endpoint allows the client to unpublish all of the articles and\ncomments created by a user.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThis specified user's articles and comments will be unpublished and will no longer be\nvisible to the public. They will remain in the database and will set back to draft status\non the specified user's  dashboard. Any notifications associated with the specified user's\narticles and comments will be deleted.\n\nNote this endpoint unpublishes articles and comments asychronously: it will return a 204 NO CONTENT\nstatus code immediately, but the articles and comments will not be unpublished until the\nrequest is completed on the server.",
      operationId: 'unpublishUser',
      responses: {
        '204': { description: "User's articles and comments successfully unpublished" },
        '401': {
          content: { 'application/json': { example: { error: 'unauthorized', status: 401 } } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { example: { error: 'not found', status: 404 } } },
          description: 'Unknown User ID (still accepted for async processing)',
        },
      },
      summary: "Unpublish a User's Articles and Comments",
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/videos',
    describeRoute({
      description:
        'This endpoint allows the client to retrieve a list of articles that are uploaded with a video.\n\nIt will only return published video articles ordered by descending popularity.\n\nIt supports pagination, each page will contain 24 articles by default.',
      operationId: 'videos',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  cloudinary_video_url:
                    'https://dw71fyauz7yz9.cloudfront.net/video-upload__1e42eb0bab4abb3c63baeb5e8bdfe69f/thumbs-video-upload__1e42eb0bab4abb3c63baeb5e8bdfe69f-00001.png',
                  id: 636,
                  path: '/username499/i-know-why-the-caged-bird-sings201-4ncl',
                  title: 'I Know Why the Caged Bird Sings201',
                  type_of: 'video_article',
                  user: { name: 'Kenneth "Ardelia" \\:/ Luettgen' },
                  user_id: 936,
                  video_duration_in_minutes: '00:00',
                  video_source_url:
                    'https://dw71fyauz7yz9.cloudfront.net/video-upload__1e42eb0bab4abb3c63baeb5e8bdfe69f/video-upload__1e42eb0bab4abb3c63baeb5e8bdfe69f.m3u8',
                },
                {
                  cloudinary_video_url:
                    'https://dw71fyauz7yz9.cloudfront.net/video-upload__1e42eb0bab4abb3c63baeb5e8bdfe69f/thumbs-video-upload__1e42eb0bab4abb3c63baeb5e8bdfe69f-00001.png',
                  id: 637,
                  path: '/username500/as-i-lay-dying202-1ba2',
                  title: 'As I Lay Dying202',
                  type_of: 'video_article',
                  user: { name: 'Fleta "Alleen" \\:/ Jerde' },
                  user_id: 937,
                  video_duration_in_minutes: '00:00',
                  video_source_url:
                    'https://dw71fyauz7yz9.cloudfront.net/video-upload__1e42eb0bab4abb3c63baeb5e8bdfe69f/video-upload__1e42eb0bab4abb3c63baeb5e8bdfe69f.m3u8',
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(VideoArticleSchema))),
            },
          },
          description: 'A List of all articles with videos',
        },
      },
      security: [],
      summary: 'Articles with a video',
      tags: ['videos', 'articles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '24' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
