import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const inflectionsHandler = new Hono().get(
  '/inflections',
  describeRoute({
    description: 'List inflected forms',
    operationId: 'listInflectedForms',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Inflected forms of "United States" in Russian': {
                value: [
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
              },
            },
            schema: resolver(
              type(
                type({
                  'features?': type(type({ 'index?': 'number', 'value?': 'string' })).array(),
                  'isLemma?': 'boolean',
                  'text?': 'string',
                }),
              ).array(),
            ),
          },
        },
        description: 'Inflected forms of "United States" in Russian',
      },
    },
    summary: 'List inflected forms',
    tags: ['Language Model Direct Access'],
  }),
  validator('query', type({ 'language?': 'string', 'lexeme?': 'string', 'family?': 'string' })),
  validator('header', type({ 'ocp-apim-subscription-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
