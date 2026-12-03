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
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    features: Type.Optional(
                      Type.Array(
                        Type.Object({
                          index: Type.Optional(Type.Number({ examples: [9] })),
                          value: Type.Optional(Type.String({ examples: ['3'] })),
                        }),
                        {
                          examples: [
                            [
                              { index: 9, value: '3' },
                              { index: 15, value: 'NOM' },
                            ],
                          ],
                        },
                      ),
                    ),
                    isLemma: Type.Optional(Type.Boolean({ examples: [true] })),
                    text: Type.Optional(Type.String({ examples: ['Соединённые Штаты Америки'] })),
                  }),
                  {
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
                  },
                ),
              ),
            ),
          },
        },
        description: 'Inflected forms of "United States" in Russian',
      },
    },
    summary: 'List inflected forms',
    tags: ['Language Model Direct Access'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        language: Type.Optional(Type.String({ examples: ['{language_code}'] })),
        lexeme: Type.Optional(Type.String({ examples: ['{lexeme_id}'] })),
        family: Type.Optional(Type.String({ examples: ['{family_id}'] })),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'ocp-apim-subscription-key': Type.Optional(Type.String({ examples: ['{{apiKey}}'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
