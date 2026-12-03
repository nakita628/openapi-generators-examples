import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    publication_id: v.pipe(
                      v.string(),
                      v.description('Unique hash id of the publication.'),
                      v.metadata({ examples: ['29038077e4c6'] }),
                    ),
                    publication_slug: v.pipe(
                      v.string(),
                      v.description(
                        'Same publication slug that you passed in the path parameters.',
                      ),
                      v.metadata({ examples: ['codex'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Publication ID',
      tags: ['Publication'],
    }),
    validator(
      'param',
      v.object({ publication_slug: v.pipe(v.string(), v.metadata({ examples: ['codex'] })) }),
    ),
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
                v.partial(
                  v.object({
                    creator: v.pipe(v.string(), v.metadata({ examples: ['8a819983d566'] })),
                    description: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          "Towards AI is the world's leading AI and technology publication. Publishing unbiased AI and technology-related articles. Read by thought-leaders and decision-makers around the world.",
                        ],
                      }),
                    ),
                    editors: v.array(
                      v.pipe(v.string(), v.metadata({ examples: ['aea8a19ea239'] })),
                    ),
                    facebook_pagename: v.pipe(v.string(), v.metadata({ examples: ['towardsAl'] })),
                    followers: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [25260] }),
                    ),
                    id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })),
                    instagram_username: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['towards_ai'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Towards AI'] })),
                    slug: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['towards-artificial-intelligence'] }),
                    ),
                    tagline: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ["The World's Leading AI and Technology Publication"],
                      }),
                    ),
                    tags: v.array(
                      v.pipe(v.string(), v.metadata({ examples: ['ARTIFICIAL INTELLIGENCE'] })),
                    ),
                    twitter_username: v.pipe(v.string(), v.metadata({ examples: ['towards_AI'] })),
                    url: v.pipe(v.string(), v.metadata({ examples: ['pub.towardsai.net'] })),
                  }),
                ),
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
      v.object({ publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })) }),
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
                v.partial(
                  v.object({
                    publication_articles: v.array(
                      v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
                    ),
                  }),
                ),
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
      v.object({ publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({ from: v.pipe(v.string(), v.metadata({ examples: ['2023-01-31T13:10:00'] })) }),
      ),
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
                v.partial(
                  v.object({
                    creator_id: v.pipe(v.string(), v.metadata({ examples: ['aea8a19ea239'] })),
                    description: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'We have moved our newsletter. Subscribe → https://ws.towardsai.net/subscribe',
                        ],
                      }),
                    ),
                    id: v.pipe(v.string(), v.metadata({ examples: ['d710a73cd042'] })),
                    image: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['https://miro.medium.com/1*j2OVd7j2o2FHeE7T8TzpXw.png'],
                      }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['This AI newsletter is all you need'] }),
                    ),
                    slug: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['this-ai-newsletter-is-all-you-need'] }),
                    ),
                    subscribers: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [6752] }),
                    ),
                  }),
                ),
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
      v.object({ publication_id: v.pipe(v.string(), v.metadata({ examples: ['98111c9905da'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
