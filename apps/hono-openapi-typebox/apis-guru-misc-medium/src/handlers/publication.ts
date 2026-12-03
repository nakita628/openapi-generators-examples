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
                toStandardSchemaV1(
                  Type.Object({
                    publication_id: Type.Optional(
                      Type.String({
                        description: 'Unique hash id of the publication.',
                        examples: ['29038077e4c6'],
                      }),
                    ),
                    publication_slug: Type.Optional(
                      Type.String({
                        description:
                          'Same publication slug that you passed in the path parameters.',
                        examples: ['codex'],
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
      toStandardSchemaV1(Type.Object({ publication_slug: Type.String({ examples: ['codex'] }) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    creator: Type.Optional(Type.String({ examples: ['8a819983d566'] })),
                    description: Type.Optional(
                      Type.String({
                        examples: [
                          "Towards AI is the world's leading AI and technology publication. Publishing unbiased AI and technology-related articles. Read by thought-leaders and decision-makers around the world.",
                        ],
                      }),
                    ),
                    editors: Type.Optional(Type.Array(Type.String({ examples: ['aea8a19ea239'] }))),
                    facebook_pagename: Type.Optional(Type.String({ examples: ['towardsAl'] })),
                    followers: Type.Optional(Type.Integer({ examples: [25260] })),
                    id: Type.Optional(Type.String({ examples: ['98111c9905da'] })),
                    instagram_username: Type.Optional(Type.String({ examples: ['towards_ai'] })),
                    name: Type.Optional(Type.String({ examples: ['Towards AI'] })),
                    slug: Type.Optional(
                      Type.String({ examples: ['towards-artificial-intelligence'] }),
                    ),
                    tagline: Type.Optional(
                      Type.String({
                        examples: ["The World's Leading AI and Technology Publication"],
                      }),
                    ),
                    tags: Type.Optional(
                      Type.Array(Type.String({ examples: ['ARTIFICIAL INTELLIGENCE'] })),
                    ),
                    twitter_username: Type.Optional(Type.String({ examples: ['towards_AI'] })),
                    url: Type.Optional(Type.String({ examples: ['pub.towardsai.net'] })),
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
      toStandardSchemaV1(
        Type.Object({ publication_id: Type.String({ examples: ['98111c9905da'] }) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    publication_articles: Type.Optional(
                      Type.Array(Type.String({ examples: ['67fa62fc1971'] })),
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
      toStandardSchemaV1(
        Type.Object({ publication_id: Type.String({ examples: ['98111c9905da'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ from: Type.Optional(Type.String({ examples: ['2023-01-31T13:10:00'] })) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    creator_id: Type.Optional(Type.String({ examples: ['aea8a19ea239'] })),
                    description: Type.Optional(
                      Type.String({
                        examples: [
                          'We have moved our newsletter. Subscribe → https://ws.towardsai.net/subscribe',
                        ],
                      }),
                    ),
                    id: Type.Optional(Type.String({ examples: ['d710a73cd042'] })),
                    image: Type.Optional(
                      Type.String({
                        examples: ['https://miro.medium.com/1*j2OVd7j2o2FHeE7T8TzpXw.png'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({ examples: ['This AI newsletter is all you need'] }),
                    ),
                    slug: Type.Optional(
                      Type.String({ examples: ['this-ai-newsletter-is-all-you-need'] }),
                    ),
                    subscribers: Type.Optional(Type.Integer({ examples: [6752] })),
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
      toStandardSchemaV1(
        Type.Object({ publication_id: Type.String({ examples: ['98111c9905da'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
