import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const sensesHandler = new Hono().get(
  '/senses',
  describeRoute({
    description: 'Fetches and outputs all senses related to a word.',
    operationId: 'listWordSenses',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Interpretations of "couscous"': {
                value: [
                  {
                    families: [
                      {
                        Key: 51804,
                        Value: {},
                        definition:
                          'a pasta made in northern Africa of crushed and steamed semolina',
                      },
                    ],
                    features: [
                      { index: 16, value: '1' },
                      { index: 22, type: 'Semantics', value: 'FOOD' },
                      { index: 4, value: 'REG' },
                      { index: 3, value: 'YES' },
                      { index: 26, value: 'PH' },
                      { index: 24, value: 'THNG' },
                      { index: 23, value: 'THNG' },
                      { index: 22, value: 'NO' },
                      { index: 1, value: 'NOUN' },
                      { index: 2, value: '1' },
                      { index: 4, type: 'Style', value: 'LAT' },
                      { index: 34, value: 'ALL' },
                      { index: 33, value: 'ALL' },
                      { index: 32, value: 'BEF' },
                      { index: 15, value: 'ALL' },
                      { index: 14, value: 'NPA' },
                      { index: 9, value: '3' },
                      { index: 5, value: 'ALL' },
                    ],
                    frequency: 1,
                    isLemma: true,
                    legacyMapId: 58076,
                    lemma: 'couscous',
                    lexemeId: 28041,
                  },
                  {
                    families: [
                      {
                        Key: 53366,
                        Value: {},
                        definition:
                          'a spicy dish that originated in northern Africa; consists of pasta steamed with a meat and vegetable stew',
                      },
                    ],
                    features: [
                      { index: 16, value: '1' },
                      { index: 22, type: 'Semantics', value: 'FOOD' },
                      { index: 4, value: 'REG' },
                      { index: 3, value: 'YES' },
                      { index: 26, value: 'PH' },
                      { index: 24, value: 'THNG' },
                      { index: 23, value: 'THNG' },
                      { index: 22, value: 'NO' },
                      { index: 1, value: 'NOUN' },
                      { index: 2, value: '1' },
                      { index: 34, value: 'ALL' },
                      { index: 33, value: 'ALL' },
                      { index: 32, value: 'BEF' },
                      { index: 15, value: 'ALL' },
                      { index: 14, value: 'NPA' },
                      { index: 9, value: '3' },
                      { index: 5, value: 'ALL' },
                    ],
                    frequency: 1,
                    isLemma: true,
                    legacyMapId: 58076,
                    lemma: 'couscous',
                    lexemeId: 28041,
                  },
                ],
              },
            },
            schema: resolver(
              z
                .array(
                  z.object({
                    families: z
                      .array(
                        z.object({
                          Key: z
                            .number()
                            .meta({ examples: [51804] })
                            .exactOptional(),
                          Value: z.object({}).exactOptional(),
                          definition: z
                            .string()
                            .meta({
                              examples: [
                                'a pasta made in northern Africa of crushed and steamed semolina',
                              ],
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        examples: [
                          [
                            {
                              Key: 51804,
                              Value: {},
                              definition:
                                'a pasta made in northern Africa of crushed and steamed semolina',
                            },
                          ],
                        ],
                      })
                      .exactOptional(),
                    features: z
                      .array(
                        z.object({
                          index: z
                            .number()
                            .meta({ examples: [16] })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({ examples: ['Semantics'] })
                            .exactOptional(),
                          value: z
                            .string()
                            .meta({ examples: ['1'] })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        examples: [
                          [
                            { index: 16, value: '1' },
                            { index: 22, type: 'Semantics', value: 'FOOD' },
                            { index: 4, value: 'REG' },
                            { index: 3, value: 'YES' },
                            { index: 26, value: 'PH' },
                            { index: 24, value: 'THNG' },
                            { index: 23, value: 'THNG' },
                            { index: 22, value: 'NO' },
                            { index: 1, value: 'NOUN' },
                            { index: 2, value: '1' },
                            { index: 4, type: 'Style', value: 'LAT' },
                            { index: 34, value: 'ALL' },
                            { index: 33, value: 'ALL' },
                            { index: 32, value: 'BEF' },
                            { index: 15, value: 'ALL' },
                            { index: 14, value: 'NPA' },
                            { index: 9, value: '3' },
                            { index: 5, value: 'ALL' },
                          ],
                        ],
                      })
                      .exactOptional(),
                    frequency: z
                      .number()
                      .meta({ examples: [1] })
                      .exactOptional(),
                    isLemma: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    legacyMapId: z
                      .number()
                      .meta({ examples: [58076] })
                      .exactOptional(),
                    lemma: z
                      .string()
                      .meta({ examples: ['couscous'] })
                      .exactOptional(),
                    lexemeId: z
                      .number()
                      .meta({ examples: [28041] })
                      .exactOptional(),
                  }),
                )
                .meta({
                  examples: [
                    [
                      {
                        families: [
                          {
                            Key: 51804,
                            Value: {},
                            definition:
                              'a pasta made in northern Africa of crushed and steamed semolina',
                          },
                        ],
                        features: [
                          { index: 16, value: '1' },
                          { index: 22, type: 'Semantics', value: 'FOOD' },
                          { index: 4, value: 'REG' },
                          { index: 3, value: 'YES' },
                          { index: 26, value: 'PH' },
                          { index: 24, value: 'THNG' },
                          { index: 23, value: 'THNG' },
                          { index: 22, value: 'NO' },
                          { index: 1, value: 'NOUN' },
                          { index: 2, value: '1' },
                          { index: 4, type: 'Style', value: 'LAT' },
                          { index: 34, value: 'ALL' },
                          { index: 33, value: 'ALL' },
                          { index: 32, value: 'BEF' },
                          { index: 15, value: 'ALL' },
                          { index: 14, value: 'NPA' },
                          { index: 9, value: '3' },
                          { index: 5, value: 'ALL' },
                        ],
                        frequency: 1,
                        isLemma: true,
                        legacyMapId: 58076,
                        lemma: 'couscous',
                        lexemeId: 28041,
                      },
                      {
                        families: [
                          {
                            Key: 53366,
                            Value: {},
                            definition:
                              'a spicy dish that originated in northern Africa; consists of pasta steamed with a meat and vegetable stew',
                          },
                        ],
                        features: [
                          { index: 16, value: '1' },
                          { index: 22, type: 'Semantics', value: 'FOOD' },
                          { index: 4, value: 'REG' },
                          { index: 3, value: 'YES' },
                          { index: 26, value: 'PH' },
                          { index: 24, value: 'THNG' },
                          { index: 23, value: 'THNG' },
                          { index: 22, value: 'NO' },
                          { index: 1, value: 'NOUN' },
                          { index: 2, value: '1' },
                          { index: 34, value: 'ALL' },
                          { index: 33, value: 'ALL' },
                          { index: 32, value: 'BEF' },
                          { index: 15, value: 'ALL' },
                          { index: 14, value: 'NPA' },
                          { index: 9, value: '3' },
                          { index: 5, value: 'ALL' },
                        ],
                        frequency: 1,
                        isLemma: true,
                        legacyMapId: 58076,
                        lemma: 'couscous',
                        lexemeId: 28041,
                      },
                    ],
                  ],
                }),
            ),
          },
        },
        description: 'Interpretations of "couscous"',
      },
    },
    summary: 'List word senses',
    tags: ['Language Model Direct Access'],
  }),
  validator(
    'query',
    z.object({
      language: z
        .string()
        .meta({ examples: ['{language_code}'] })
        .exactOptional(),
      word: z
        .string()
        .meta({ examples: ['{word}'] })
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
