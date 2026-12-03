import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    author: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
                    claps: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [53] }),
                    ),
                    id: v.pipe(v.string(), v.metadata({ examples: ['f06086080568'] })),
                    image_url: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png'],
                      }),
                    ),
                    is_locked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    is_series: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    lang: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
                    last_modified_at: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2021-05-28 04:22:48'] }),
                    ),
                    publication_id: v.pipe(v.string(), v.metadata({ examples: ['e7040e67514c'] })),
                    published_at: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2020-08-25 11:08:18'] }),
                    ),
                    reading_time: v.pipe(v.number(), v.metadata({ examples: [3.5720125786164] })),
                    responses_count: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [10] }),
                    ),
                    subtitle: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['Re-energize your relationship in the midst of a crisis'],
                      }),
                    ),
                    tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['relationships'] }))),
                    title: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['4 Tips to Strengthen Your Bonds — Now'] }),
                    ),
                    topics: v.array(
                      v.pipe(v.string(), v.metadata({ examples: ['mental-health'] })),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
                        ],
                      }),
                    ),
                    voters: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [3] }),
                    ),
                    word_count: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [845] }),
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
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['f06086080568'] })) }),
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
                v.partial(
                  v.object({
                    content: v.pipe(
                      v.string(),
                      v.metadata({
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
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] })) }),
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
                v.partial(
                  v.object({
                    article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
                    count: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [145] }),
                    ),
                    voters: v.array(v.pipe(v.string(), v.metadata({ examples: ['fa40650a485'] }))),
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
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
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
                v.partial(
                  v.object({
                    markdown: v.pipe(
                      v.string(),
                      v.metadata({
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
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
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
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
                    related_articles: v.array(
                      v.pipe(v.string(), v.metadata({ examples: ['f393206c6626'] })),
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
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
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
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
                    responses: v.array(
                      v.pipe(v.string(), v.metadata({ examples: ['a9bbc22aa1e6'] })),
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
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
