import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const publicationHandler = new Hono()
  .get(
    '/publication/id_for/:publication_slug',
    describeRoute({
      description:
        "Returns the unique `publication_id` for the given `publication_slug`.\n\n**Note:** You can find the `publication_slug` from the publication's homepage URL.\n- medium.com/**publication_slug**\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  publication_id: z
                    .string()
                    .meta({
                      description: 'Unique hash id of the publication.',
                      examples: ['29038077e4c6'],
                    })
                    .exactOptional(),
                  publication_slug: z
                    .string()
                    .meta({
                      description: 'Same publication slug that you passed in the path parameters.',
                      examples: ['codex'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Publication ID',
      tags: ['Publication'],
    }),
    validator('param', z.object({ publication_slug: z.string().meta({ examples: ['codex'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id',
    describeRoute({
      description:
        'Returns the publication related information such as *Publication name, Tagline, Description, Tags, Followers Count, Twitter username, Instagram username, Facebook Page name, etc …*\n\n**Note:** If you don\'t know the `publication_id`, you can get it from any article published by it. Use endpoint "/article/{article_id}" to retrieve the `publication_id`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  creator: z
                    .string()
                    .meta({ examples: ['8a819983d566'] })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({
                      examples: [
                        "Towards AI is the world's leading AI and technology publication. Publishing unbiased AI and technology-related articles. Read by thought-leaders and decision-makers around the world.",
                      ],
                    })
                    .exactOptional(),
                  editors: z.array(z.string().meta({ examples: ['aea8a19ea239'] })).exactOptional(),
                  facebook_pagename: z
                    .string()
                    .meta({ examples: ['towardsAl'] })
                    .exactOptional(),
                  followers: z
                    .int32()
                    .meta({ examples: [25260] })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ examples: ['98111c9905da'] })
                    .exactOptional(),
                  instagram_username: z
                    .string()
                    .meta({ examples: ['towards_ai'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Towards AI'] })
                    .exactOptional(),
                  slug: z
                    .string()
                    .meta({ examples: ['towards-artificial-intelligence'] })
                    .exactOptional(),
                  tagline: z
                    .string()
                    .meta({ examples: ["The World's Leading AI and Technology Publication"] })
                    .exactOptional(),
                  tags: z
                    .array(z.string().meta({ examples: ['ARTIFICIAL INTELLIGENCE'] }))
                    .exactOptional(),
                  twitter_username: z
                    .string()
                    .meta({ examples: ['towards_AI'] })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ examples: ['pub.towardsai.net'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Publication Info',
      tags: ['Publication'],
    }),
    validator(
      'param',
      z.object({ publication_id: z.string().meta({ examples: ['98111c9905da'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/articles',
    describeRoute({
      description:
        'Returns the list of `articles_ids`, of the latest 25 articles, posted in that publication.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  publication_articles: z
                    .array(z.string().meta({ examples: ['67fa62fc1971'] }))
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Publication Articles',
      tags: ['Publication'],
    }),
    validator(
      'param',
      z.object({ publication_id: z.string().meta({ examples: ['98111c9905da'] }) }),
    ),
    validator(
      'query',
      z.object({
        from: z
          .string()
          .meta({ examples: ['2023-01-31T13:10:00'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/newsletter',
    describeRoute({
      description:
        'Returns the newsletter related information such as *id, name, description, slug, creator_id, subscribers, image_url, etc …*\n\n**Note:** If you don\'t know the `publication_id`, you can get it from any article published by it. Use endpoint "/article/{article_id}" to retrieve the `publication_id`.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  creator_id: z
                    .string()
                    .meta({ examples: ['aea8a19ea239'] })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({
                      examples: [
                        'We have moved our newsletter. Subscribe → https://ws.towardsai.net/subscribe',
                      ],
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ examples: ['d710a73cd042'] })
                    .exactOptional(),
                  image: z
                    .string()
                    .meta({ examples: ['https://miro.medium.com/1*j2OVd7j2o2FHeE7T8TzpXw.png'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['This AI newsletter is all you need'] })
                    .exactOptional(),
                  slug: z
                    .string()
                    .meta({ examples: ['this-ai-newsletter-is-all-you-need'] })
                    .exactOptional(),
                  subscribers: z
                    .int32()
                    .meta({ examples: [6752] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Publication Newsletter',
      tags: ['Publication'],
    }),
    validator(
      'param',
      z.object({ publication_id: z.string().meta({ examples: ['98111c9905da'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
