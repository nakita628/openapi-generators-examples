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

export const listsHandler = new Hono()
  .get(
    '/lists/popular',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns the most popular lists. Popularity is calculated using total number of likes and comments.',
      operationId: 'Get popular lists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment_count: 20,
                      like_count: 109,
                      list: {
                        allow_comments: true,
                        comment_count: 20,
                        created_at: '2015-10-11T17:00:54.000Z',
                        description: 'So cute.',
                        display_numbers: true,
                        ids: { slug: 'top-chihuahua-movies', trakt: 1338 },
                        item_count: 50,
                        likes: 109,
                        name: 'Top Chihuahua Movies',
                        privacy: 'public',
                        sort_by: 'rank',
                        sort_how: 'asc',
                        type: 'personal',
                        updated_at: '2015-10-11T17:00:54.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin Nemeth',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                      },
                    },
                    {
                      comment_count: 10,
                      like_count: 99,
                      list: {
                        allow_comments: true,
                        comment_count: 10,
                        created_at: '2014-10-11T17:00:54.000Z',
                        description: 'How could my brain conceive them?',
                        display_numbers: true,
                        ids: { slug: 'incredible-thoughts', trakt: 1337 },
                        item_count: 50,
                        likes: 99,
                        name: 'Incredible Thoughts',
                        privacy: 'public',
                        sort_by: 'rank',
                        sort_how: 'asc',
                        type: 'personal',
                        updated_at: '2014-10-11T17:00:54.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin Nemeth',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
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
      summary: 'Get popular lists',
      tags: ['Lists'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/trending',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists with the most likes and comments over the last 7 days.',
      operationId: 'Get trending lists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment_count: 5,
                      like_count: 5,
                      list: {
                        allow_comments: true,
                        comment_count: 10,
                        created_at: '2014-10-11T17:00:54.000Z',
                        description: 'How could my brain conceive them?',
                        display_numbers: true,
                        ids: { slug: 'incredible-thoughts', trakt: 1337 },
                        item_count: 50,
                        likes: 99,
                        name: 'Incredible Thoughts',
                        privacy: 'public',
                        sort_by: 'rank',
                        sort_how: 'asc',
                        type: 'personal',
                        updated_at: '2014-10-11T17:00:54.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin Nemeth',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                      },
                    },
                    {
                      comment_count: 4,
                      like_count: 4,
                      list: {
                        allow_comments: true,
                        comment_count: 20,
                        created_at: '2015-10-11T17:00:54.000Z',
                        description: 'So cute.',
                        display_numbers: true,
                        ids: { slug: 'top-chihuahua-movies', trakt: 1338 },
                        item_count: 50,
                        likes: 109,
                        name: 'Top Chihuahua Movies',
                        privacy: 'public',
                        sort_by: 'rank',
                        sort_how: 'asc',
                        type: 'personal',
                        updated_at: '2015-10-11T17:00:54.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin Nemeth',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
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
      summary: 'Get trending lists',
      tags: ['Lists'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:id',
    describeRoute({
      description:
        '#### &#128513; Emojis\n\nReturns a single list. Use the [**/lists/:id/items**](#reference/lists/list-items) method to get the actual items this list contains.\n\n**Note:** You must use an integer `id`, and only public lists will return data.',
      operationId: 'Get list',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allow_comments: true,
                    comment_count: 0,
                    created_at: '2014-10-11T17:00:54.000Z',
                    description:
                      'Next time you want to introduce someone to Star Wars for the first time, watch the films with them in this order: IV, V, II, III, VI.',
                    display_numbers: true,
                    ids: { slug: 'star-wars-in-machete-order', trakt: 55 },
                    item_count: 5,
                    likes: 0,
                    name: 'Star Wars in machete order',
                    privacy: 'public',
                    sort_by: 'rank',
                    sort_how: 'asc',
                    type: 'personal',
                    updated_at: '2014-10-11T17:00:54.000Z',
                    user: {
                      ids: { slug: 'sean' },
                      name: 'Sean Rudford',
                      private: false,
                      username: 'sean',
                      vip: true,
                      vip_ep: false,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Sort-By': { schema: { type: 'string' } },
            'X-Sort-How': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get list',
      tags: ['Lists'],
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
    '/lists/:id/comments/:sort',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a list. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, and most `replies`.',
      operationId: 'Get all list comments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: "Can't wait to watch everything on this epic list!",
                      created_at: '2011-03-25T22:35:17.000Z',
                      id: 8,
                      likes: 0,
                      parent_id: 0,
                      replies: 0,
                      review: false,
                      spoiler: false,
                      updated_at: '2011-03-25T22:35:17.000Z',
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
      summary: 'Get all list comments',
      tags: ['Lists'],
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
          sort: Type.Union([
            Type.Literal('newest'),
            Type.Literal('oldest'),
            Type.Literal('likes'),
            Type.Literal('replies'),
          ]),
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
    '/lists/:id/items/:type',
    describeRoute({
      description:
        "#### &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nGet all items on a personal list. Items can be a `movie`, `show`, `season`, `episode`, or `person`. You can optionally specify the `type` parameter with a single value or comma delimited string for multiple item types.\n\n#### Notes\n\nEach list item contains a `notes` field with text entered by the user.\n\n#### Sorting Headers\n\nAll list items are sorted by ascending `rank`. We also send `X-Sort-By` and `X-Sort-How` headers which can be used to custom sort the list _**in your app**_ based on the user's preference. Values for `X-Sort-By` include `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, `votes`, `my_rating`, `random`, `watched`, and `collected`. Values for `X-Sort-How` include `asc` and `desc`.",
      operationId: 'Get items on a list',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: 101,
                      listed_at: '2014-06-16T06:07:12.000Z',
                      movie: {
                        ids: {
                          imdb: 'tt0076759',
                          slug: 'star-wars-episode-iv-a-new-hope-1977',
                          tmdb: 11,
                          trakt: 12,
                        },
                        title: 'Star Wars: Episode IV - A New Hope',
                        year: 1977,
                      },
                      notes: null,
                      rank: 1,
                      type: 'movie',
                    },
                    {
                      id: 102,
                      listed_at: '2014-06-16T06:07:12.000Z',
                      notes: null,
                      rank: 2,
                      show: {
                        ids: {
                          imdb: 'tt1520211',
                          slug: 'the-walking-dead',
                          tmdb: 1402,
                          trakt: 2,
                          tvdb: 153021,
                        },
                        title: 'The Walking Dead',
                        year: 2010,
                      },
                      type: 'show',
                    },
                    {
                      id: 103,
                      listed_at: '2014-06-16T06:07:12.000Z',
                      notes: null,
                      rank: 3,
                      season: { ids: { tmdb: 3572, tvdb: 30272 }, number: 1 },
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
                      type: 'season',
                    },
                    {
                      episode: {
                        ids: { imdb: null, tmdb: 62133, trakt: 2, tvdb: 3859791 },
                        number: 2,
                        season: 0,
                        title: 'Wedding Day',
                      },
                      id: 104,
                      listed_at: '2014-06-17T06:52:03.000Z',
                      notes: null,
                      rank: 4,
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
                      type: 'episode',
                    },
                    {
                      id: 105,
                      listed_at: '2014-06-17T06:52:03.000Z',
                      notes: null,
                      person: {
                        ids: { imdb: 'nm1330560', slug: 'garrett-hedlund', tmdb: 9828, trakt: 1 },
                        name: 'Garrett Hedlund',
                      },
                      rank: 5,
                      type: 'person',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Private-User': { schema: { type: 'string' } },
            'X-Sort-By': { schema: { type: 'string' } },
            'X-Sort-How': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get items on a list',
      tags: ['Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: Type.Union([
            Type.Literal('movie'),
            Type.Literal('show'),
            Type.Literal('season'),
            Type.Literal('episode'),
            Type.Literal('person'),
          ]),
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
    '/lists/:id/likes',
    describeRoute({
      description: '#### &#128196; Pagination\n\nReturns all users who liked a list.',
      operationId: 'Get all users who liked a list',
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
      summary: 'Get all users who liked a list',
      tags: ['Lists'],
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
