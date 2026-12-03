import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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

export const articleHandler = new Hono()
  .get(
    '/article/:article_id',
    describeRoute({
      description:
        'Returns the article related information such as *Title, Subtitle, Tags,  Topics* (assigned by Medium), *Publication, Published date and time,  Clap Count, Voter Count, Word Count, Reading Time, Language, etc…*\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    author: Type.Optional(Type.String({ examples: ['1985b61817c3'] })),
                    claps: Type.Optional(Type.Integer({ examples: [53] })),
                    id: Type.Optional(Type.String({ examples: ['f06086080568'] })),
                    image_url: Type.Optional(
                      Type.String({
                        examples: ['https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png'],
                      }),
                    ),
                    is_locked: Type.Optional(Type.Boolean({ examples: [true] })),
                    is_series: Type.Optional(Type.Boolean({ examples: [false] })),
                    lang: Type.Optional(Type.String({ examples: ['en'] })),
                    last_modified_at: Type.Optional(
                      Type.String({ examples: ['2021-05-28 04:22:48'] }),
                    ),
                    publication_id: Type.Optional(Type.String({ examples: ['e7040e67514c'] })),
                    published_at: Type.Optional(Type.String({ examples: ['2020-08-25 11:08:18'] })),
                    reading_time: Type.Optional(Type.Number({ examples: [3.5720125786164] })),
                    responses_count: Type.Optional(Type.Integer({ examples: [10] })),
                    subtitle: Type.Optional(
                      Type.String({
                        examples: ['Re-energize your relationship in the midst of a crisis'],
                      }),
                    ),
                    tags: Type.Optional(Type.Array(Type.String({ examples: ['relationships'] }))),
                    title: Type.Optional(
                      Type.String({ examples: ['4 Tips to Strengthen Your Bonds — Now'] }),
                    ),
                    topics: Type.Optional(Type.Array(Type.String({ examples: ['mental-health'] }))),
                    url: Type.Optional(
                      Type.String({
                        examples: [
                          'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
                        ],
                      }),
                    ),
                    voters: Type.Optional(Type.Integer({ examples: [3] })),
                    word_count: Type.Optional(Type.Integer({ examples: [845] })),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Article Info',
      tags: ['Article'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ article_id: Type.String({ examples: ['f06086080568'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/content',
    describeRoute({
      description: 'Returns the content of an article/story, for the corresponding `article_id`\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    content: Type.Optional(
                      Type.String({
                        examples: ['Article title\nArticle Subtitle\nArticle Content ....\n'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get Article's Content",
      tags: ['Article'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ article_id: Type.String({ examples: ['562c5821b5f0'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/fans',
    describeRoute({
      description:
        'Returns a list of `user_ids` of the people who clapped on the article (a.k.a `voters`).\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    article_id: Type.Optional(Type.String({ examples: ['67fa62fc1971'] })),
                    count: Type.Optional(Type.Integer({ examples: [145] })),
                    voters: Type.Optional(Type.Array(Type.String({ examples: ['fa40650a485'] }))),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Article Fans',
      tags: ['Article'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ article_id: Type.String({ examples: ['67fa62fc1971'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/markdown',
    describeRoute({
      description:
        'Returns the markdown of an article/story from Medium, for the corresponding `article_id`\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    markdown: Type.Optional(
                      Type.String({
                        examples: [
                          '# Article title\n## Article Subtitle\nArticle **Content** with lot of _markups_ ....\n![Images Alt](Image URL)\n',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get Article's Markdown",
      tags: ['Article'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ article_id: Type.String({ examples: ['67fa62fc1971'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/related',
    describeRoute({
      description:
        'Returns a list of `article_ids` of the related posts. (Length = 5)\n\n**Note:** If the given article is self-published, related posts will belong to the same author,  else related posts will belong to the publication in which the article is published.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String({ examples: ['67fa62fc1971'] })),
                    related_articles: Type.Optional(
                      Type.Array(Type.String({ examples: ['f393206c6626'] })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Related Articles',
      tags: ['Article'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ article_id: Type.String({ examples: ['67fa62fc1971'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/responses',
    describeRoute({
      description:
        'Returns a list of responses (`response_ids`, same as `article_ids`) for a given article (`article_id`)\nNote: To see the content of the response, use the "Get Article\'s Content" endpoint\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String({ examples: ['67fa62fc1971'] })),
                    responses: Type.Optional(
                      Type.Array(Type.String({ examples: ['a9bbc22aa1e6'] })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Article Responses',
      tags: ['Article'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ article_id: Type.String({ examples: ['67fa62fc1971'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
