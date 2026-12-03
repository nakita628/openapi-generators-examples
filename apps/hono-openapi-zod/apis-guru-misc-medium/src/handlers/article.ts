import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  author: z
                    .string()
                    .meta({ examples: ['1985b61817c3'] })
                    .exactOptional(),
                  claps: z
                    .int32()
                    .meta({ examples: [53] })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ examples: ['f06086080568'] })
                    .exactOptional(),
                  image_url: z
                    .string()
                    .meta({ examples: ['https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png'] })
                    .exactOptional(),
                  is_locked: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  is_series: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  lang: z
                    .string()
                    .meta({ examples: ['en'] })
                    .exactOptional(),
                  last_modified_at: z
                    .string()
                    .meta({ examples: ['2021-05-28 04:22:48'] })
                    .exactOptional(),
                  publication_id: z
                    .string()
                    .meta({ examples: ['e7040e67514c'] })
                    .exactOptional(),
                  published_at: z
                    .string()
                    .meta({ examples: ['2020-08-25 11:08:18'] })
                    .exactOptional(),
                  reading_time: z
                    .number()
                    .meta({ examples: [3.5720125786164] })
                    .exactOptional(),
                  responses_count: z
                    .int32()
                    .meta({ examples: [10] })
                    .exactOptional(),
                  subtitle: z
                    .string()
                    .meta({ examples: ['Re-energize your relationship in the midst of a crisis'] })
                    .exactOptional(),
                  tags: z.array(z.string().meta({ examples: ['relationships'] })).exactOptional(),
                  title: z
                    .string()
                    .meta({ examples: ['4 Tips to Strengthen Your Bonds — Now'] })
                    .exactOptional(),
                  topics: z.array(z.string().meta({ examples: ['mental-health'] })).exactOptional(),
                  url: z
                    .string()
                    .meta({
                      examples: [
                        'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
                      ],
                    })
                    .exactOptional(),
                  voters: z
                    .int32()
                    .meta({ examples: [3] })
                    .exactOptional(),
                  word_count: z
                    .int32()
                    .meta({ examples: [845] })
                    .exactOptional(),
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
    validator('param', z.object({ article_id: z.string().meta({ examples: ['f06086080568'] }) })),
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
                z.object({
                  content: z
                    .string()
                    .meta({ examples: ['Article title\nArticle Subtitle\nArticle Content ....\n'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get Article's Content",
      tags: ['Article'],
    }),
    validator('param', z.object({ article_id: z.string().meta({ examples: ['562c5821b5f0'] }) })),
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
                z.object({
                  article_id: z
                    .string()
                    .meta({ examples: ['67fa62fc1971'] })
                    .exactOptional(),
                  count: z
                    .int32()
                    .meta({ examples: [145] })
                    .exactOptional(),
                  voters: z.array(z.string().meta({ examples: ['fa40650a485'] })).exactOptional(),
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
    validator('param', z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) })),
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
                z.object({
                  markdown: z
                    .string()
                    .meta({
                      examples: [
                        '# Article title\n## Article Subtitle\nArticle **Content** with lot of _markups_ ....\n![Images Alt](Image URL)\n',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Get Article's Markdown",
      tags: ['Article'],
    }),
    validator('param', z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) })),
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
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['67fa62fc1971'] })
                    .exactOptional(),
                  related_articles: z
                    .array(z.string().meta({ examples: ['f393206c6626'] }))
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Related Articles',
      tags: ['Article'],
    }),
    validator('param', z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) })),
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
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['67fa62fc1971'] })
                    .exactOptional(),
                  responses: z
                    .array(z.string().meta({ examples: ['a9bbc22aa1e6'] }))
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Article Responses',
      tags: ['Article'],
    }),
    validator('param', z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
