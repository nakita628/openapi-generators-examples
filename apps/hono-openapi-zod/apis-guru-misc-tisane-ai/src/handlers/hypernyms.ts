import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const hypernymsHandler = new Hono().get(
  '/hypernyms',
  describeRoute({
    description:
      'Lists all hypernyms related to a family. A hypernym is a parent concent. E.g. "vehicle" is a hypernym of "truck".',
    operationId: 'listHypernyms',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Hypernyms of Darth Vader': {
                value: [
                  [68126, 1, 'the principal bad character in a film or work of fiction'],
                  [155184, 1, 'a member of the Jedi order in the Star Wars franchise'],
                  [
                    61305,
                    2,
                    'an imaginary person represented in a work of fiction (play or film or story).   \r\n E.g. "she is the main character in the novel"',
                  ],
                  [62644, 2, 'a person who does harm to others'],
                  [
                    10275,
                    3,
                    'a human being.   \r\n E.g. "there was too much for one person to do"',
                  ],
                  [
                    60709,
                    3,
                    'a creature of the imagination; a person that exists only in legends or myths or fiction',
                  ],
                  [61497, 3, 'a person who for some reason is not wanted or welcome'],
                  [
                    10268,
                    4,
                    'a living thing that has (or can develop) the ability to act or function independently',
                  ],
                  [10267, 5, 'a living (or once living) entity'],
                  [10278, 6, 'an object occurring naturally; not made by man'],
                  [
                    10265,
                    7,
                    'a thing; a tangible and visible entity; an entity that can cast a shadow.   \r\n E.g. "it was full of rackets, balls and other objects"',
                  ],
                  [10258, 8, 'an entity that has physical existence'],
                ],
              },
            },
            schema: resolver(
              z
                .array(
                  z
                    .array(
                      z
                        .union([
                          z.number().meta({ examples: [68126] }),
                          z
                            .string()
                            .meta({
                              examples: [
                                'the principal bad character in a film or work of fiction',
                              ],
                            }),
                        ])
                        .meta({ examples: [68126] }),
                    )
                    .meta({
                      examples: [
                        [68126, 1, 'the principal bad character in a film or work of fiction'],
                      ],
                    }),
                )
                .meta({
                  examples: [
                    [
                      [68126, 1, 'the principal bad character in a film or work of fiction'],
                      [155184, 1, 'a member of the Jedi order in the Star Wars franchise'],
                      [
                        61305,
                        2,
                        'an imaginary person represented in a work of fiction (play or film or story).   \r\n E.g. "she is the main character in the novel"',
                      ],
                      [62644, 2, 'a person who does harm to others'],
                      [
                        10275,
                        3,
                        'a human being.   \r\n E.g. "there was too much for one person to do"',
                      ],
                      [
                        60709,
                        3,
                        'a creature of the imagination; a person that exists only in legends or myths or fiction',
                      ],
                      [61497, 3, 'a person who for some reason is not wanted or welcome'],
                      [
                        10268,
                        4,
                        'a living thing that has (or can develop) the ability to act or function independently',
                      ],
                      [10267, 5, 'a living (or once living) entity'],
                      [10278, 6, 'an object occurring naturally; not made by man'],
                      [
                        10265,
                        7,
                        'a thing; a tangible and visible entity; an entity that can cast a shadow.   \r\n E.g. "it was full of rackets, balls and other objects"',
                      ],
                      [10258, 8, 'an entity that has physical existence'],
                    ],
                  ],
                }),
            ),
          },
        },
        description: 'Hypernyms of Darth Vader',
      },
    },
    summary: 'List hypernyms',
    tags: ['Language Model Direct Access'],
  }),
  validator(
    'query',
    z.object({
      family: z
        .string()
        .meta({ examples: ['{family_id}'] })
        .exactOptional(),
      maxLevel: z
        .string()
        .meta({ examples: ['{max_number_of_levels}'] })
        .exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      'ocp-apim-subscription-key': z
        .string()
        .meta({ examples: ['{{apiKey}}'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
