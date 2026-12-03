import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Array(
                  Schema.Struct({
                    families: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          Key: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [51804] }),
                          ),
                          Value: Schema.optionalKey(Schema.Struct({})),
                          definition: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'a pasta made in northern Africa of crushed and steamed semolina',
                              ],
                            }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              Key: 51804,
                              Value: {},
                              definition:
                                'a pasta made in northern Africa of crushed and steamed semolina',
                            },
                          ],
                        ],
                      }),
                    ),
                    features: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          index: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [16] }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Semantics'] }),
                          ),
                          value: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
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
                      }),
                    ),
                    frequency: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                    ),
                    isLemma: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    legacyMapId: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [58076] }),
                    ),
                    lemma: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['couscous'] }),
                    ),
                    lexemeId: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [28041] }),
                    ),
                  }),
                ).annotate({
                  jsonSchemaExamples: [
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        language: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{language_code}'] }),
        ),
        word: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{word}'] })),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'ocp-apim-subscription-key': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{apiKey}}'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
