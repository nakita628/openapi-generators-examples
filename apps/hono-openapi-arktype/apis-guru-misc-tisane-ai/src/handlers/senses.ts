import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type(
                type({
                  'families?': type(
                    type({ 'Key?': 'number', 'Value?': type({}), 'definition?': 'string' }),
                  ).array(),
                  'features?': type(
                    type({ 'index?': 'number', 'type?': 'string', 'value?': 'string' }),
                  ).array(),
                  'frequency?': 'number',
                  'isLemma?': 'boolean',
                  'legacyMapId?': 'number',
                  'lemma?': 'string',
                  'lexemeId?': 'number',
                }),
              ).array(),
            ),
          },
        },
        description: 'Interpretations of "couscous"',
      },
    },
    summary: 'List word senses',
    tags: ['Language Model Direct Access'],
  }),
  validator('query', type({ 'language?': 'string', 'word?': 'string' })),
  validator('header', type({ 'ocp-apim-subscription-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
