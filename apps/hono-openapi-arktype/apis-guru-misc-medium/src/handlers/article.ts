import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'author?': 'string',
                  'claps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'id?': 'string',
                  'image_url?': 'string',
                  'is_locked?': 'boolean',
                  'is_series?': 'boolean',
                  'lang?': 'string',
                  'last_modified_at?': 'string',
                  'publication_id?': 'string',
                  'published_at?': 'string',
                  'reading_time?': 'number',
                  'responses_count?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'subtitle?': 'string',
                  'tags?': 'string[]',
                  'title?': 'string',
                  'topics?': 'string[]',
                  'url?': 'string',
                  'voters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'word_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Article Info',
      tags: ['Article'],
    }),
    validator('param', type({ article_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/content',
    describeRoute({
      description: 'Returns the content of an article/story, for the corresponding `article_id`\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'content?': 'string' })) } },
          description: 'OK',
        },
      },
      summary: "Get Article's Content",
      tags: ['Article'],
    }),
    validator('param', type({ article_id: 'string' })),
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
                type({
                  'article_id?': 'string',
                  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'voters?': 'string[]',
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Article Fans',
      tags: ['Article'],
    }),
    validator('param', type({ article_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/markdown',
    describeRoute({
      description:
        'Returns the markdown of an article/story from Medium, for the corresponding `article_id`\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'markdown?': 'string' })) } },
          description: 'OK',
        },
      },
      summary: "Get Article's Markdown",
      tags: ['Article'],
    }),
    validator('param', type({ article_id: 'string' })),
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
              schema: resolver(type({ 'id?': 'string', 'related_articles?': 'string[]' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Related Articles',
      tags: ['Article'],
    }),
    validator('param', type({ article_id: 'string' })),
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
              schema: resolver(type({ 'id?': 'string', 'responses?': 'string[]' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Article Responses',
      tags: ['Article'],
    }),
    validator('param', type({ article_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
