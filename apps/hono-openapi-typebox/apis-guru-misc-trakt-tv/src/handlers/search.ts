import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const searchHandler = new Hono()
  .get(
    '/search/:id_type/:id',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nLookup items by their Trakt, IMDB, TMDB, or TVDB ID. If you use the search url without a `type` it might return multiple items if the `id_type` is not globally unique. Specify the `type` of results by sending a single value or a comma delimited string for multiple types.\n\n| Type | URL |\n|---|---|\n| `trakt` | `/search/trakt/:id` |\n|  | `/search/trakt/:id?type=movie` |\n|  | `/search/trakt/:id?type=show` |\n|  | `/search/trakt/:id?type=episode` |\n|  | `/search/trakt/:id?type=person` |\n| `imdb` | `/search/imdb/:id` |\n| `tmdb` | `/search/tmdb/:id` |\n|  | `/search/tmdb/:id?type=movie` |\n|  | `/search/tmdb/:id?type=show` |\n|  | `/search/tmdb/:id?type=episode` |\n|  | `/search/tmdb/:id?type=person` |\n| `tvdb` | `/search/tvdb/:id` |\n|  | `/search/tvdb/:id?type=show` |\n|  | `/search/tvdb/:id?type=episode` |',
      operationId: 'Get ID lookup results',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      movie: {
                        ids: {
                          imdb: 'tt1104001',
                          slug: 'tron-legacy-2010',
                          tmdb: 20526,
                          trakt: 12601,
                        },
                        title: 'TRON: Legacy',
                        year: 2010,
                      },
                      score: null,
                      type: 'movie',
                    },
                  ],
                },
              },
            },
          },
          description: '```\n/search/trakt/12601?type=movie\n/search/imdb/tt1104001\n```',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get ID lookup results',
      tags: ['Search'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_type: Type.Union([
            Type.Literal('trakt'),
            Type.Literal('imdb'),
            Type.Literal('tmdb'),
            Type.Literal('tvdb'),
          ]),
          id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([
              Type.Literal('movie'),
              Type.Literal('show'),
              Type.Literal('episode'),
              Type.Literal('person'),
              Type.Literal('list'),
            ]),
          ),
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
    '/search/:type',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nSearch all text fields that a media object contains (i.e. title, overview, etc). Results are ordered by the most relevant score. Specify the `type` of results by sending a single value or a comma delimited string for multiple types.\n\n#### Special Characters\n\nOur search engine (Solr) gives the following characters special meaning when they appear in a query:\n\n`+ - && || ! ( ) { } [ ] ^ " ~ * ? : /`\n\nTo interpret any of these characters literally (and not as a special character), precede the character with a backslash `\\` character.\n\n#### Search Fields\n\nBy default, all text fields are used to search for the `query`. You can optionally specify the `fields` parameter with a single value or comma delimited string for multiple fields. Each `type` has specific `fields` that can be specified. This can be useful if you want to support more strict searches (i.e. title only).\n\n| Type | Field |\n|---|---|\n| `movie` | `title` |\n|  | `tagline` |\n|  | `overview` |\n|  | `people` |\n|  | `translations` |\n|  | `aliases` |\n| `show` | `title` |\n|  | `overview` |\n|  | `people` |\n|  | `translations` |\n|  | `aliases` |\n| `episode` | `title` |\n|  | `overview` |\n| `person` | `name` |\n|  | `biography` |\n| `list` | `name` |\n|  | `description` |',
      operationId: 'Get text query results',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      movie: {
                        ids: {
                          imdb: 'tt1104001',
                          slug: 'tron-legacy-2010',
                          tmdb: 20526,
                          trakt: 12601,
                        },
                        title: 'TRON: Legacy',
                        year: 2010,
                      },
                      score: 26.019499,
                      type: 'movie',
                    },
                    {
                      score: 19.533358,
                      show: {
                        ids: {
                          imdb: 'tt1812523',
                          slug: 'tron-uprising',
                          tmdb: 34356,
                          trakt: 34209,
                          tvdb: 258480,
                        },
                        title: 'Tron: Uprising',
                        year: 2012,
                      },
                      type: 'show',
                    },
                    {
                      episode: {
                        ids: { imdb: null, tmdb: 786460, trakt: 793693, tvdb: 4318713 },
                        number: 1,
                        season: 1,
                        title: 'The Renegade (1)',
                      },
                      score: 42.50835,
                      show: {
                        ids: {
                          imdb: 'tt1812523',
                          slug: 'tron-uprising',
                          tmdb: 34356,
                          trakt: 34209,
                          tvdb: 258480,
                        },
                        title: 'Tron: Uprising',
                        year: 2012,
                      },
                      type: 'episode',
                    },
                    {
                      person: {
                        ids: { imdb: 'nm0000313', slug: 'jeff-bridges', tmdb: 1229, trakt: 4173 },
                        name: 'Jeff Bridges',
                      },
                      score: 53.421608,
                      type: 'person',
                    },
                    {
                      list: {
                        allow_comments: true,
                        comment_count: 0,
                        created_at: '2016-04-22T05:54:55.000Z',
                        description: 'Let food be thy medicine and medicine be thy food.',
                        display_numbers: true,
                        ids: { slug: 'open-your-eyes', trakt: 2180135 },
                        item_count: 22,
                        likes: 6,
                        name: 'Open Your Eyes',
                        privacy: 'public',
                        sort_by: 'rank',
                        sort_how: 'asc',
                        type: 'personal',
                        updated_at: '2016-06-29T09:47:40.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin Nemeth',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: true,
                        },
                      },
                      score: 38.643196,
                      type: 'list',
                    },
                  ],
                },
              },
            },
          },
          description: '```\n/search/movie,show,episode,person,list?query=tron\n```',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get text query results',
      tags: ['Search'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([
            Type.Literal('movie'),
            Type.Literal('show'),
            Type.Literal('episode'),
            Type.Literal('person'),
            Type.Literal('list'),
          ]),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.String() }))),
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
        Type.Union([
          Type.Literal('title'),
          Type.Literal('tagline'),
          Type.Literal('overview'),
          Type.Literal('people'),
          Type.Literal('translations'),
          Type.Literal('aliases'),
          Type.Literal('name'),
          Type.Literal('biography'),
          Type.Literal('description'),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
