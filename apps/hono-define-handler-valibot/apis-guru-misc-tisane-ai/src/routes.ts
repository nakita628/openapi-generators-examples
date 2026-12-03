import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getHypernymsHandler = defineHandler({
  query: v.partial(
    v.object({
      family: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })),
      maxLevel: v.pipe(v.string(), v.metadata({ examples: ['{max_number_of_levels}'] })),
    }),
  ),
  header: v.partial(
    v.object({
      'ocp-apim-subscription-key': v.pipe(v.string(), v.metadata({ examples: ['{{apiKey}}'] })),
    }),
  ),
  response: v.pipe(
    v.array(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.metadata({ examples: [68126] })),
              v.pipe(
                v.string(),
                v.metadata({
                  examples: ['the principal bad character in a film or work of fiction'],
                }),
              ),
            ]),
            v.metadata({ examples: [68126] }),
          ),
        ),
        v.metadata({
          examples: [[68126, 1, 'the principal bad character in a film or work of fiction']],
        }),
      ),
    ),
    v.metadata({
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
  query: v.partial(
    v.object({
      family: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })),
      maxLevel: v.pipe(v.string(), v.metadata({ examples: ['{max_number_of_levels}'] })),
    }),
  ),
  header: v.partial(
    v.object({
      'ocp-apim-subscription-key': v.pipe(v.string(), v.metadata({ examples: ['{{apiKey}}'] })),
    }),
  ),
})

export const getInflectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      language: v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] })),
      lexeme: v.pipe(v.string(), v.metadata({ examples: ['{lexeme_id}'] })),
      family: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })),
    }),
  ),
  header: v.partial(
    v.object({
      'ocp-apim-subscription-key': v.pipe(v.string(), v.metadata({ examples: ['{{apiKey}}'] })),
    }),
  ),
  response: v.pipe(
    v.array(
      v.partial(
        v.object({
          features: v.pipe(
            v.array(
              v.partial(
                v.object({
                  index: v.pipe(v.number(), v.metadata({ examples: [9] })),
                  value: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  { index: 9, value: '3' },
                  { index: 15, value: 'NOM' },
                ],
              ],
            }),
          ),
          isLemma: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          text: v.pipe(v.string(), v.metadata({ examples: ['Соединённые Штаты Америки'] })),
        }),
      ),
    ),
    v.metadata({
      examples: [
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
  query: v.partial(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })) })),
  header: v.partial(
    v.object({
      'ocp-apim-subscription-key': v.pipe(v.string(), v.metadata({ examples: ['{{apiKey}}'] })),
    }),
  ),
  response: v.partial(
    v.object({
      definition: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'a literary technique that introduces a radical change in the direction or expected outcome of the plot in a work of fiction',
          ],
        }),
      ),
      description: v.pipe(v.string(), v.metadata({ examples: ['plot twist'] })),
      hypernyms: v.pipe(
        v.array(
          v.pipe(
            v.array(v.pipe(v.number(), v.metadata({ examples: [49398] }))),
            v.metadata({ examples: [[49398, 1]] }),
          ),
        ),
        v.metadata({
          examples: [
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
      permId: v.pipe(v.string(), v.metadata({ examples: [''] })),
      requestId: v.pipe(
        v.string(),
        v.metadata({ examples: ['d67becb4-bf42-4ab8-854d-9442d956e43b'] }),
      ),
      wikidata: v.pipe(v.string(), v.metadata({ examples: ['Q1321123'] })),
      wordnet30: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
})

export const getSensesHandler = defineHandler({
  query: v.partial(
    v.object({
      language: v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] })),
      word: v.pipe(v.string(), v.metadata({ examples: ['{word}'] })),
    }),
  ),
  header: v.partial(
    v.object({
      'ocp-apim-subscription-key': v.pipe(v.string(), v.metadata({ examples: ['{{apiKey}}'] })),
    }),
  ),
  response: v.pipe(
    v.array(
      v.partial(
        v.object({
          families: v.pipe(
            v.array(
              v.partial(
                v.object({
                  Key: v.pipe(v.number(), v.metadata({ examples: [51804] })),
                  Value: v.partial(v.object({})),
                  definition: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['a pasta made in northern Africa of crushed and steamed semolina'],
                    }),
                  ),
                }),
              ),
            ),
            v.metadata({
              examples: [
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
          features: v.pipe(
            v.array(
              v.partial(
                v.object({
                  index: v.pipe(v.number(), v.metadata({ examples: [16] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['Semantics'] })),
                  value: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
          frequency: v.pipe(v.number(), v.metadata({ examples: [1] })),
          isLemma: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          legacyMapId: v.pipe(v.number(), v.metadata({ examples: [58076] })),
          lemma: v.pipe(v.string(), v.metadata({ examples: ['couscous'] })),
          lexemeId: v.pipe(v.number(), v.metadata({ examples: [28041] })),
        }),
      ),
    ),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      language: v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['{Grammar/Style/Semantics}'] })),
      description: v.pipe(v.string(), v.metadata({ examples: ['{feature_list_name}'] })),
    }),
  ),
  header: v.partial(
    v.object({
      'ocp-apim-subscription-key': v.pipe(v.string(), v.metadata({ examples: ['{{apiKey}}'] })),
    }),
  ),
  response: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['ada'] }))),
    v.metadata({
      examples: [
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
