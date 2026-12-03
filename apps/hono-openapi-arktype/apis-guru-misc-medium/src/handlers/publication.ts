import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'publication_id?': type('string').describe('Unique hash id of the publication.'),
                  'publication_slug?': type('string').describe(
                    'Same publication slug that you passed in the path parameters.',
                  ),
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
    validator('param', type({ publication_slug: 'string' })),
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
                type({
                  'creator?': 'string',
                  'description?': 'string',
                  'editors?': 'string[]',
                  'facebook_pagename?': 'string',
                  'followers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'id?': 'string',
                  'instagram_username?': 'string',
                  'name?': 'string',
                  'slug?': 'string',
                  'tagline?': 'string',
                  'tags?': 'string[]',
                  'twitter_username?': 'string',
                  'url?': 'string',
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
    validator('param', type({ publication_id: 'string' })),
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
            'application/json': { schema: resolver(type({ 'publication_articles?': 'string[]' })) },
          },
          description: 'OK',
        },
      },
      summary: 'Get Publication Articles',
      tags: ['Publication'],
    }),
    validator('param', type({ publication_id: 'string' })),
    validator('query', type({ 'from?': 'string' })),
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
                type({
                  'creator_id?': 'string',
                  'description?': 'string',
                  'id?': 'string',
                  'image?': 'string',
                  'name?': 'string',
                  'slug?': 'string',
                  'subscribers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
    validator('param', type({ publication_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
