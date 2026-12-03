import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    publication_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique hash id of the publication.',
                        jsonSchemaExamples: ['29038077e4c6'],
                      }),
                    ),
                    publication_slug: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Same publication slug that you passed in the path parameters.',
                        jsonSchemaExamples: ['codex'],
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
      summary: 'Get Publication ID',
      tags: ['Publication'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_slug: Schema.String.annotate({ jsonSchemaExamples: ['codex'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    creator: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['8a819983d566'] }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          "Towards AI is the world's leading AI and technology publication. Publishing unbiased AI and technology-related articles. Read by thought-leaders and decision-makers around the world.",
                        ],
                      }),
                    ),
                    editors: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['aea8a19ea239'] }),
                      ),
                    ),
                    facebook_pagename: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['towardsAl'] }),
                    ),
                    followers: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        jsonSchemaExamples: [25260],
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
                    ),
                    instagram_username: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['towards_ai'] }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Towards AI'] }),
                    ),
                    slug: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['towards-artificial-intelligence'],
                      }),
                    ),
                    tagline: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ["The World's Leading AI and Technology Publication"],
                      }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['ARTIFICIAL INTELLIGENCE'] }),
                      ),
                    ),
                    twitter_username: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['towards_AI'] }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['pub.towardsai.net'] }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    publication_articles: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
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
      summary: 'Get Publication Articles',
      tags: ['Publication'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-31T13:10:00'] }),
          ),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    creator_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['aea8a19ea239'] }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'We have moved our newsletter. Subscribe → https://ws.towardsai.net/subscribe',
                        ],
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['d710a73cd042'] }),
                    ),
                    image: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'https://miro.medium.com/1*j2OVd7j2o2FHeE7T8TzpXw.png',
                        ],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['This AI newsletter is all you need'],
                      }),
                    ),
                    slug: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['this-ai-newsletter-is-all-you-need'],
                      }),
                    ),
                    subscribers: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        jsonSchemaExamples: [6752],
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
      summary: 'Get Publication Newsletter',
      tags: ['Publication'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
