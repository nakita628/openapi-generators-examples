import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getHypernymsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      family: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{family_id}'] })),
      maxLevel: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{max_number_of_levels}'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocp-apim-subscription-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{apiKey}}'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Array(
        Schema.Union([
          Schema.Number.annotate({ jsonSchemaExamples: [68126] }),
          Schema.String.annotate({
            jsonSchemaExamples: ['the principal bad character in a film or work of fiction'],
          }),
        ]).annotate({ jsonSchemaExamples: [68126] }),
      ).annotate({
        jsonSchemaExamples: [
          [68126, 1, 'the principal bad character in a film or work of fiction'],
        ],
      }),
    ).annotate({
      jsonSchemaExamples: [
        [
          [68126, 1, 'the principal bad character in a film or work of fiction'],
          [155184, 1, 'a member of the Jedi order in the Star Wars franchise'],
          [
            61305,
            2,
            'an imaginary person represented in a work of fiction (play or film or story).   \r\n E.g. "she is the main character in the novel"',
          ],
          [62644, 2, 'a person who does harm to others'],
          [10275, 3, 'a human being.   \r\n E.g. "there was too much for one person to do"'],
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
})

export const getHyponymsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      family: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{family_id}'] })),
      maxLevel: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{max_number_of_levels}'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocp-apim-subscription-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{apiKey}}'] }),
      ),
    }),
  ),
})

export const getInflectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{language_code}'] }),
      ),
      lexeme: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{lexeme_id}'] })),
      family: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{family_id}'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocp-apim-subscription-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{apiKey}}'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        features: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              index: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [9] })),
              value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
            }),
          ).annotate({
            jsonSchemaExamples: [
              [
                { index: 9, value: '3' },
                { index: 15, value: 'NOM' },
              ],
            ],
          }),
        ),
        isLemma: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        text: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Соединённые Штаты Америки'] }),
        ),
      }),
    ).annotate({
      jsonSchemaExamples: [
        [
          {
            features: [
              { index: 9, value: '3' },
              { index: 15, value: 'NOM' },
            ],
            isLemma: true,
            text: 'Соединённые Штаты Америки',
          },
          {
            features: [
              { index: 15, value: 'GEN' },
              { index: 9, value: '3' },
            ],
            text: 'Соединенных Штатов Америки',
          },
          {
            features: [
              { index: 15, value: 'INST' },
              { index: 9, value: '3' },
            ],
            text: 'Соединенными Штатами Америки',
          },
          {
            features: [
              { index: 15, value: 'DAT' },
              { index: 9, value: '3' },
            ],
            text: 'Соединенным Штатам Америки',
          },
          {
            features: [
              { index: 15, value: 'PREP' },
              { index: 9, value: '3' },
            ],
            text: 'Соединенных Штатах Америки',
          },
          {
            features: [
              { index: 24, value: 'THNG' },
              { index: 2, value: '1' },
              { index: 9, value: '3' },
              { index: 7, value: 'NA' },
              { index: 15, value: 'ACC' },
            ],
            text: 'Соединённые Штаты Америки',
          },
        ],
      ],
    }),
  ),
})

export const getLmFamilyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{family_id}'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocp-apim-subscription-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{apiKey}}'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      definition: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'a literary technique that introduces a radical change in the direction or expected outcome of the plot in a work of fiction',
          ],
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['plot twist'] }),
      ),
      hypernyms: Schema.optionalKey(
        Schema.Array(
          Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [49398] })).annotate({
            jsonSchemaExamples: [[49398, 1]],
          }),
        ).annotate({
          jsonSchemaExamples: [
            [
              [49398, 1],
              [50078, 1],
              [49393, 2],
              [50079, 2],
              [49327, 3],
              [10295, 4],
            ],
          ],
        }),
      ),
      permId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      requestId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['d67becb4-bf42-4ab8-854d-9442d956e43b'] }),
      ),
      wikidata: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Q1321123'] })),
      wordnet30: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
    }),
  ),
})

export const getSensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{language_code}'] }),
      ),
      word: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{word}'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocp-apim-subscription-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{apiKey}}'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        families: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              Key: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [51804] })),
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
                  definition: 'a pasta made in northern Africa of crushed and steamed semolina',
                },
              ],
            ],
          }),
        ),
        features: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              index: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [16] })),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Semantics'] }),
              ),
              value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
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
        frequency: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
        isLemma: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        legacyMapId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [58076] })),
        lemma: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['couscous'] })),
        lexemeId: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [28041] })),
      }),
    ).annotate({
      jsonSchemaExamples: [
        [
          {
            families: [
              {
                Key: 51804,
                Value: {},
                definition: 'a pasta made in northern Africa of crushed and steamed semolina',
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
})

export const getValuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{language_code}'] }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{Grammar/Style/Semantics}'] }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{feature_list_name}'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocp-apim-subscription-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{apiKey}}'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ada'] })).annotate({
      jsonSchemaExamples: [
        [
          'ada',
          'american_express',
          'authorities',
          'bcg',
          'bitcoin',
          'dash',
          'diners_club',
          'darknet',
          'discovery',
          'ethereum',
          'extremist',
          'facebook',
          'fictional_character',
          'hexadecimal',
          'http',
          'iban',
          'important_person',
          'instagram',
          'intelligence_agency',
          'jcb',
          'law_enforcement_agency',
          'litecoin',
          'mastercard',
          'md5',
          'media',
          'monero',
          'monero_payment_id',
          'maestro',
          'ordinal',
          'piracy',
          'pnr',
          'sha-1',
          'spiritual_being',
          'tor',
          'twitter',
          'unix',
          'unionpay',
          'v4',
          'v6',
          'visa',
          'weibo',
          'windows',
          'zcash',
        ],
      ],
    }),
  ),
})
