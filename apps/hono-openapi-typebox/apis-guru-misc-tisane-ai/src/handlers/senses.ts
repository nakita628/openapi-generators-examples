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
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    families: Type.Optional(
                      Type.Array(
                        Type.Object({
                          Key: Type.Optional(Type.Number({ examples: [51804] })),
                          Value: Type.Optional(Type.Object({})),
                          definition: Type.Optional(
                            Type.String({
                              examples: [
                                'a pasta made in northern Africa of crushed and steamed semolina',
                              ],
                            }),
                          ),
                        }),
                        {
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
                        },
                      ),
                    ),
                    features: Type.Optional(
                      Type.Array(
                        Type.Object({
                          index: Type.Optional(Type.Number({ examples: [16] })),
                          type: Type.Optional(Type.String({ examples: ['Semantics'] })),
                          value: Type.Optional(Type.String({ examples: ['1'] })),
                        }),
                        {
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
                        },
                      ),
                    ),
                    frequency: Type.Optional(Type.Number({ examples: [1] })),
                    isLemma: Type.Optional(Type.Boolean({ examples: [true] })),
                    legacyMapId: Type.Optional(Type.Number({ examples: [58076] })),
                    lemma: Type.Optional(Type.String({ examples: ['couscous'] })),
                    lexemeId: Type.Optional(Type.Number({ examples: [28041] })),
                  }),
                  {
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
                  },
                ),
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
    toStandardSchemaV1(
      Type.Object({
        language: Type.Optional(Type.String({ examples: ['{language_code}'] })),
        word: Type.Optional(Type.String({ examples: ['{word}'] })),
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
