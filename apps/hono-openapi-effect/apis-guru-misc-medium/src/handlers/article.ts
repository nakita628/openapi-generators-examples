import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    author: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }),
                    ),
                    claps: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [53] }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['f06086080568'] }),
                    ),
                    image_url: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png',
                        ],
                      }),
                    ),
                    is_locked: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    is_series: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    lang: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                    ),
                    last_modified_at: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2021-05-28 04:22:48'] }),
                    ),
                    publication_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['e7040e67514c'] }),
                    ),
                    published_at: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2020-08-25 11:08:18'] }),
                    ),
                    reading_time: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [3.5720125786164] }),
                    ),
                    responses_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [10] }),
                    ),
                    subtitle: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Re-energize your relationship in the midst of a crisis',
                        ],
                      }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['relationships'] }),
                      ),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['4 Tips to Strengthen Your Bonds — Now'],
                      }),
                    ),
                    topics: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['mental-health'] }),
                      ),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
                        ],
                      }),
                    ),
                    voters: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [3] }),
                    ),
                    word_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [845] }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['f06086080568'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    content: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Article title\nArticle Subtitle\nArticle Content ....\n',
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
      summary: "Get Article's Content",
      tags: ['Article'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['562c5821b5f0'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    article_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
                    ),
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [145] }),
                    ),
                    voters: Schema.optionalKey(
                      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['fa40650a485'] })),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    markdown: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
                    ),
                    related_articles: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['f393206c6626'] }),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
                    ),
                    responses: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['a9bbc22aa1e6'] }),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
