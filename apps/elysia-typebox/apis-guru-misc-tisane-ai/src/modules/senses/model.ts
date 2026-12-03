import { t, type UnwrapSchema } from 'elysia'

export const SensesModel = {
  listWordSensesQuery: t.Object({
    language: t.Optional(t.String({ example: '{language_code}' })),
    word: t.Optional(t.String({ example: '{word}' })),
  }),
  listWordSensesHeaders: t.Object({
    'ocp-apim-subscription-key': t.Optional(t.String({ example: '{{apiKey}}' })),
  }),
  listWordSensesResponse200: t.Array(
    t.Object({
      families: t.Optional(
        t.Array(
          t.Object({
            Key: t.Optional(t.Number({ example: 51804 })),
            Value: t.Optional(t.Object({})),
            definition: t.Optional(
              t.String({
                example: 'a pasta made in northern Africa of crushed and steamed semolina',
              }),
            ),
          }),
          {
            example: [
              {
                Key: 51804,
                Value: {},
                definition: 'a pasta made in northern Africa of crushed and steamed semolina',
              },
            ],
          },
        ),
      ),
      features: t.Optional(
        t.Array(
          t.Object({
            index: t.Optional(t.Number({ example: 16 })),
            type: t.Optional(t.String({ example: 'Semantics' })),
            value: t.Optional(t.String({ example: '1' })),
          }),
          {
            example: [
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
          },
        ),
      ),
      frequency: t.Optional(t.Number({ example: 1 })),
      isLemma: t.Optional(t.Boolean({ example: true })),
      legacyMapId: t.Optional(t.Number({ example: 58076 })),
      lemma: t.Optional(t.String({ example: 'couscous' })),
      lexemeId: t.Optional(t.Number({ example: 28041 })),
    }),
    {
      example: [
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
    },
  ),
} as const

export type SensesModel = { [k in keyof typeof SensesModel]: UnwrapSchema<(typeof SensesModel)[k]> }
