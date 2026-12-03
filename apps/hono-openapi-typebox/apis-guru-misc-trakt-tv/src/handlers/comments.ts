import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const commentsHandler = new Hono()
  .post(
    '/comments',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#128513; Emojis\n\nAdd a new comment to a movie, show, season, episode, or list. Make sure to allow and encourage *spoilers* to be indicated in your app and follow the rules listed above.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| item <span style="color:red;">*</a> | object | | `movie`, `show`, `season`, `episode`, or `list` object. (see examples &#8594;) |\n| `comment` <span style="color:red;">*</a> | string |  | Text for the comment. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |\n| `sharing`  | object | | Control sharing to any connected social networks. (see below &#8595;) |\n\n#### Sharing\n\nThe `sharing` object is optional and will apply the user\'s settings if not sent. If `sharing` is sent, each key will override the user\'s setting for that social network. Send `true` to post or `false` to not post on the indicated social network. You can see which social networks a user has connected with the [**/users/settings**](/reference/users/settings) method.\n\n| Key | Type |\n|---|---|\n| `twitter` | boolean |\n| `tumblr` | boolean |\n| `medium` | boolean |',
      operationId: 'Post a comment',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    comment: 'I want candy.',
                    created_at: '2014-08-04T06:46:01.000Z',
                    id: 190,
                    likes: 0,
                    parent_id: 0,
                    replies: 0,
                    review: false,
                    spoiler: false,
                    updated_at: '2014-08-04T06:46:01.000Z',
                    user: {
                      ids: { slug: 'sean' },
                      name: 'Sean Rudford',
                      private: false,
                      username: 'sean',
                      vip: true,
                      vip_ep: false,
                    },
                    user_stats: { completed_count: 1, play_count: 1, rating: null },
                  },
                },
              },
            },
          },
          description: 'Created',
          headers: {},
        },
      },
      security: [{ oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }],
      summary: 'Post a comment',
      tags: ['Comments'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            comment: Type.Optional(Type.String()),
            movie: Type.Optional(
              Type.Object({
                ids: Type.Optional(
                  Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                ),
                title: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
              }),
            ),
            sharing: Type.Optional(
              Type.Object({
                medium: Type.Optional(Type.Boolean()),
                tumblr: Type.Optional(Type.Boolean()),
                twitter: Type.Optional(Type.Boolean()),
              }),
            ),
            spoiler: Type.Optional(Type.Boolean()),
          },
          {
            examples: [
              {
                comment: "Oh, I wasn't really listening.",
                movie: {
                  ids: {
                    imdb: 'tt2015381',
                    slug: 'guardians-of-the-galaxy-2014',
                    tmdb: 118340,
                    trakt: 28,
                  },
                  title: 'Guardians of the Galaxy',
                  year: 2014,
                },
                sharing: { medium: true, tumblr: false, twitter: true },
                spoiler: false,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/recent/:comment_type/:type',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns the most recently written comments across all of Trakt. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
      operationId: 'Get recently created comments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: {
                        comment: 'Great kickoff to a new Batman trilogy!',
                        created_at: '2015-04-25T00:14:57.000Z',
                        id: 267,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-25T00:14:57.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 10 },
                      },
                      movie: {
                        ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                        title: 'Batman Begins',
                        year: 2005,
                      },
                      type: 'movie',
                    },
                    {
                      comment: {
                        comment: 'Skyler, I AM THE DANGER.',
                        created_at: '2015-02-18T06:02:30.000Z',
                        id: 199,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-02-18T06:02:30.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 10 },
                      },
                      show: {
                        ids: {
                          imdb: 'tt0903747',
                          slug: 'breaking-bad',
                          tmdb: 1396,
                          trakt: 1,
                          tvdb: 81189,
                        },
                        title: 'Breaking Bad',
                        year: 2008,
                      },
                      type: 'show',
                    },
                    {
                      comment: {
                        comment: 'Kicking off season 1 for a new Batman show.',
                        created_at: '2015-04-21T06:53:25.000Z',
                        id: 220,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-21T06:53:25.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 8 },
                      },
                      season: { ids: { tmdb: 60394, trakt: 3958, tvdb: 274431 }, number: 1 },
                      show: {
                        ids: {
                          imdb: 'tt3749900',
                          slug: 'gotham',
                          tmdb: 60708,
                          trakt: 869,
                          tvdb: 274431,
                        },
                        title: 'Gotham',
                        year: 2014,
                      },
                      type: 'season',
                    },
                    {
                      comment: {
                        comment: 'Is this the OC?',
                        created_at: '2015-04-21T15:42:31.000Z',
                        id: 229,
                        likes: 0,
                        parent_id: 0,
                        replies: 1,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-21T15:42:31.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 7 },
                      },
                      episode: {
                        ids: { imdb: 'tt3216414', tmdb: 975968, trakt: 63958, tvdb: 4768720 },
                        number: 1,
                        season: 1,
                        title: 'Jim Gordon',
                      },
                      show: {
                        ids: {
                          imdb: 'tt3749900',
                          slug: 'gotham',
                          tmdb: 60708,
                          trakt: 869,
                          tvdb: 274431,
                        },
                        title: 'Gotham',
                        year: 2014,
                      },
                      type: 'episode',
                    },
                    {
                      comment: {
                        comment: 'May the 4th be with you!',
                        created_at: '2014-12-08T17:34:51.000Z',
                        id: 268,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2014-12-08T17:34:51.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: null },
                      },
                      list: {
                        allow_comments: true,
                        comment_count: 0,
                        description: 'The complete Star Wars saga!',
                        display_numbers: false,
                        ids: { slug: 'star-wars', trakt: 51 },
                        item_count: 8,
                        likes: 0,
                        name: 'Star Wars',
                        privacy: 'public',
                        updated_at: '2015-04-22T22:01:39.000Z',
                      },
                      type: 'list',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get recently created comments',
      tags: ['Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          comment_type: Type.Union([
            Type.Literal('all'),
            Type.Literal('reviews'),
            Type.Literal('shouts'),
          ]),
          type: Type.Union([
            Type.Literal('all'),
            Type.Literal('movies'),
            Type.Literal('shows'),
            Type.Literal('seasons'),
            Type.Literal('episodes'),
            Type.Literal('lists'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_replies: Type.Optional(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/trending/:comment_type/:type',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns all comments with the most likes and replies over the last 7 days. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
      operationId: 'Get trending comments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: {
                        comment: 'Great kickoff to a new Batman trilogy!',
                        created_at: '2015-04-25T00:14:57.000Z',
                        id: 267,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-25T00:14:57.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 10 },
                      },
                      movie: {
                        ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                        title: 'Batman Begins',
                        year: 2005,
                      },
                      type: 'movie',
                    },
                    {
                      comment: {
                        comment: 'Skyler, I AM THE DANGER.',
                        created_at: '2015-02-18T06:02:30.000Z',
                        id: 199,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-02-18T06:02:30.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 10 },
                      },
                      show: {
                        ids: {
                          imdb: 'tt0903747',
                          slug: 'breaking-bad',
                          tmdb: 1396,
                          trakt: 1,
                          tvdb: 81189,
                        },
                        title: 'Breaking Bad',
                        year: 2008,
                      },
                      type: 'show',
                    },
                    {
                      comment: {
                        comment: 'Kicking off season 1 for a new Batman show.',
                        created_at: '2015-04-21T06:53:25.000Z',
                        id: 220,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-21T06:53:25.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 8 },
                      },
                      season: { ids: { tmdb: 60394, trakt: 3958, tvdb: 274431 }, number: 1 },
                      show: {
                        ids: {
                          imdb: 'tt3749900',
                          slug: 'gotham',
                          tmdb: 60708,
                          trakt: 869,
                          tvdb: 274431,
                        },
                        title: 'Gotham',
                        year: 2014,
                      },
                      type: 'season',
                    },
                    {
                      comment: {
                        comment: 'Is this the OC?',
                        created_at: '2015-04-21T15:42:31.000Z',
                        id: 229,
                        likes: 0,
                        parent_id: 0,
                        replies: 1,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-21T15:42:31.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 7 },
                      },
                      episode: {
                        ids: { imdb: 'tt3216414', tmdb: 975968, trakt: 63958, tvdb: 4768720 },
                        number: 1,
                        season: 1,
                        title: 'Jim Gordon',
                      },
                      show: {
                        ids: {
                          imdb: 'tt3749900',
                          slug: 'gotham',
                          tmdb: 60708,
                          trakt: 869,
                          tvdb: 274431,
                        },
                        title: 'Gotham',
                        year: 2014,
                      },
                      type: 'episode',
                    },
                    {
                      comment: {
                        comment: 'May the 4th be with you!',
                        created_at: '2014-12-08T17:34:51.000Z',
                        id: 268,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2014-12-08T17:34:51.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: null },
                      },
                      list: {
                        allow_comments: true,
                        comment_count: 0,
                        description: 'The complete Star Wars saga!',
                        display_numbers: false,
                        ids: { slug: 'star-wars', trakt: 51 },
                        item_count: 8,
                        likes: 0,
                        name: 'Star Wars',
                        privacy: 'public',
                        updated_at: '2015-04-22T22:01:39.000Z',
                      },
                      type: 'list',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get trending comments',
      tags: ['Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          comment_type: Type.Union([
            Type.Literal('all'),
            Type.Literal('reviews'),
            Type.Literal('shouts'),
          ]),
          type: Type.Union([
            Type.Literal('all'),
            Type.Literal('movies'),
            Type.Literal('shows'),
            Type.Literal('seasons'),
            Type.Literal('episodes'),
            Type.Literal('lists'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_replies: Type.Optional(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/updates/:comment_type/:type',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns the most recently updated comments across all of Trakt. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
      operationId: 'Get recently updated comments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: {
                        comment: 'Great kickoff to a new Batman trilogy!',
                        created_at: '2015-04-25T00:14:57.000Z',
                        id: 267,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-25T00:14:57.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 10 },
                      },
                      movie: {
                        ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                        title: 'Batman Begins',
                        year: 2005,
                      },
                      type: 'movie',
                    },
                    {
                      comment: {
                        comment: 'Skyler, I AM THE DANGER.',
                        created_at: '2015-02-18T06:02:30.000Z',
                        id: 199,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-02-18T06:02:30.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 10 },
                      },
                      show: {
                        ids: {
                          imdb: 'tt0903747',
                          slug: 'breaking-bad',
                          tmdb: 1396,
                          trakt: 1,
                          tvdb: 81189,
                        },
                        title: 'Breaking Bad',
                        year: 2008,
                      },
                      type: 'show',
                    },
                    {
                      comment: {
                        comment: 'Kicking off season 1 for a new Batman show.',
                        created_at: '2015-04-21T06:53:25.000Z',
                        id: 220,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-21T06:53:25.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 8 },
                      },
                      season: { ids: { tmdb: 60394, trakt: 3958, tvdb: 274431 }, number: 1 },
                      show: {
                        ids: {
                          imdb: 'tt3749900',
                          slug: 'gotham',
                          tmdb: 60708,
                          trakt: 869,
                          tvdb: 274431,
                        },
                        title: 'Gotham',
                        year: 2014,
                      },
                      type: 'season',
                    },
                    {
                      comment: {
                        comment: 'Is this the OC?',
                        created_at: '2015-04-21T15:42:31.000Z',
                        id: 229,
                        likes: 0,
                        parent_id: 0,
                        replies: 1,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-21T15:42:31.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 7 },
                      },
                      episode: {
                        ids: { imdb: 'tt3216414', tmdb: 975968, trakt: 63958, tvdb: 4768720 },
                        number: 1,
                        season: 1,
                        title: 'Jim Gordon',
                      },
                      show: {
                        ids: {
                          imdb: 'tt3749900',
                          slug: 'gotham',
                          tmdb: 60708,
                          trakt: 869,
                          tvdb: 274431,
                        },
                        title: 'Gotham',
                        year: 2014,
                      },
                      type: 'episode',
                    },
                    {
                      comment: {
                        comment: 'May the 4th be with you!',
                        created_at: '2014-12-08T17:34:51.000Z',
                        id: 268,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2014-12-08T17:34:51.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: null },
                      },
                      list: {
                        allow_comments: true,
                        comment_count: 0,
                        description: 'The complete Star Wars saga!',
                        display_numbers: false,
                        ids: { slug: 'star-wars', trakt: 51 },
                        item_count: 8,
                        likes: 0,
                        name: 'Star Wars',
                        privacy: 'public',
                        updated_at: '2015-04-22T22:01:39.000Z',
                      },
                      type: 'list',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get recently updated comments',
      tags: ['Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          comment_type: Type.Union([
            Type.Literal('all'),
            Type.Literal('reviews'),
            Type.Literal('shouts'),
          ]),
          type: Type.Union([
            Type.Literal('all'),
            Type.Literal('movies'),
            Type.Literal('shows'),
            Type.Literal('seasons'),
            Type.Literal('episodes'),
            Type.Literal('lists'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_replies: Type.Optional(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id',
    describeRoute({
      description:
        '####  &#128513; Emojis\n\nReturns a single comment and indicates how many replies it has. Use [**/comments/:id/replies**](/reference/comments/replies/) to get the actual replies.',
      operationId: 'Get a comment or reply',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    comment: 'Agreed, this show is awesome. AMC in general has awesome shows.',
                    created_at: '2010-11-03T06:30:13.000Z',
                    id: 1,
                    likes: 0,
                    parent_id: 0,
                    replies: 1,
                    review: false,
                    spoiler: false,
                    user: {
                      ids: { slug: 'justin' },
                      name: 'Justin Nemeth',
                      private: false,
                      username: 'justin',
                      vip: true,
                      vip_ep: false,
                    },
                    user_stats: { completed_count: 1, play_count: 1, rating: 8 },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Item-ID': { schema: { type: 'string' } },
            'X-Item-Type': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get a comment or reply',
      tags: ['Comments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:id',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#128513; Emojis\n\nUpdate a single comment. The OAuth user must match the author of the comment in order to update it. If not, a `401` HTTP status is returned.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| `comment` | string |  | Text for the comment. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |',
      operationId: 'Update a comment or reply',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    comment:
                      "Agreed, this show is awesome. AMC in general has awesome shows and I can't wait to see what they come up with next.",
                    created_at: '2010-11-03T06:30:13.000Z',
                    id: 1,
                    likes: 0,
                    parent_id: 0,
                    replies: 1,
                    review: false,
                    spoiler: false,
                    updated_at: '2010-11-13T06:30:13.000Z',
                    user: {
                      ids: { slug: 'justin' },
                      name: 'Justin Nemeth',
                      private: false,
                      username: 'justin',
                      vip: true,
                      vip_ep: false,
                    },
                    user_stats: { completed_count: 1, play_count: 1, rating: null },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Update a comment or reply',
      tags: ['Comments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { comment: Type.Optional(Type.String()), spoiler: Type.Optional(Type.Boolean()) },
          {
            examples: [
              {
                comment:
                  "Agreed, this show is awesome. AMC in general has awesome shows and I can't wait to see what they come up with next.",
                spoiler: false,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nDelete a single comment. The OAuth user must match the author of the comment in order to delete it. If not, a `401` HTTP status code is returned. The comment must also be less than 2 weeks old or have 0 replies. If not, a `409` HTTP status is returned.',
      operationId: 'Delete a comment or reply',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Delete a comment or reply',
      tags: ['Comments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id/item',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns the media item this comment is attached to. The media type can be `movie`, `show`, `season`, `episode`, or `list` and it also returns the standard media object for that media type.',
      operationId: 'Get the attached media item',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    show: {
                      ids: {
                        imdb: 'tt0944947',
                        slug: 'game-of-thrones',
                        tmdb: 1399,
                        trakt: 353,
                        tvdb: 121361,
                      },
                      title: 'Game of Thrones',
                      year: 2011,
                    },
                    type: 'show',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get the attached media item',
      tags: ['Comments'],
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments/:id/like',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nVotes help determine popular comments. Only one like is allowed per comment per user.',
      operationId: 'Like a comment',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Like a comment',
      tags: ['Comments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id/like',
    describeRoute({
      description: '#### &#128274; OAuth Required\n\nRemove a like on a comment.',
      operationId: 'Remove like on a comment',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Remove like on a comment',
      tags: ['Comments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id/likes',
    describeRoute({
      description:
        '#### &#128196; Pagination\n\nReturns all users who liked a comment. If you only need the `replies` count, the main `comment` object already has that, so no need to use this method.',
      operationId: 'Get all users who liked a comment',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      liked_at: '2014-09-01T09:10:11.000Z',
                      user: {
                        ids: { slug: 'sean' },
                        name: 'Sean Rudford',
                        private: false,
                        username: 'sean',
                        vip: true,
                        vip_ep: false,
                      },
                    },
                    {
                      liked_at: '2014-09-01T09:10:11.000Z',
                      user: {
                        ids: { slug: 'justin' },
                        name: 'Justin Nemeth',
                        private: false,
                        username: 'justin',
                        vip: true,
                        vip_ep: false,
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get all users who liked a comment',
      tags: ['Comments'],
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id/replies',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all replies for a comment. It is possible these replies could have replies themselves, so in that case you would just call [**/comments/:id/replies**](/reference/comments/replies/) again with the new comment `id`.',
      operationId: 'Get replies for a comment',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: 'Season 2 has really picked up the action!',
                      created_at: '2014-07-27T23:06:59.000Z',
                      id: 19,
                      likes: 0,
                      parent_id: 1,
                      replies: 0,
                      review: false,
                      spoiler: true,
                      updated_at: '2014-07-27T23:06:59.000Z',
                      user: {
                        ids: { slug: 'sean' },
                        name: 'Sean Rudford',
                        private: false,
                        username: 'sean',
                        vip: true,
                        vip_ep: false,
                      },
                      user_stats: { completed_count: 1, play_count: 1, rating: 8 },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get replies for a comment',
      tags: ['Comments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments/:id/replies',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#128513; Emojis\n\nAdd a new reply to an existing comment. Make sure to allow and encourage *spoilers* to be indicated in your app and follow the rules listed above.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| `comment` <span style="color:red;">*</a> | string |  | Text for the reply. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |',
      operationId: 'Post a reply for a comment',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    comment: "Couldn't agree more with your review!",
                    created_at: '2014-09-01T06:30:13.000Z',
                    id: 2,
                    likes: 0,
                    parent_id: 1,
                    replies: 0,
                    review: false,
                    spoiler: false,
                    updated_at: '2014-09-01T06:30:13.000Z',
                    user: {
                      ids: { slug: 'justin' },
                      name: 'Justin Nemeth',
                      private: false,
                      username: 'justin',
                      vip: true,
                      vip_ep: false,
                    },
                    user_stats: { completed_count: 1, play_count: 1, rating: null },
                  },
                },
              },
            },
          },
          description: 'Created',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Post a reply for a comment',
      tags: ['Comments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { comment: Type.Optional(Type.String()), spoiler: Type.Optional(Type.Boolean()) },
          { examples: [{ comment: "Couldn't agree more with your review!", spoiler: false }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
