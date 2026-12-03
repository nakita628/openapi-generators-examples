import { t, type UnwrapSchema } from 'elysia'

export const InflectionsModel = {
  listInflectedFormsQuery: t.Object({
    language: t.Optional(t.String({ example: '{language_code}' })),
    lexeme: t.Optional(t.String({ example: '{lexeme_id}' })),
    family: t.Optional(t.String({ example: '{family_id}' })),
  }),
  listInflectedFormsHeaders: t.Object({
    'ocp-apim-subscription-key': t.Optional(t.String({ example: '{{apiKey}}' })),
  }),
  listInflectedFormsResponse200: t.Array(
    t.Object({
      features: t.Optional(
        t.Array(
          t.Object({
            index: t.Optional(t.Number({ example: 9 })),
            value: t.Optional(t.String({ example: '3' })),
          }),
          {
            example: [
              { index: 9, value: '3' },
              { index: 15, value: 'NOM' },
            ],
          },
        ),
      ),
      isLemma: t.Optional(t.Boolean({ example: true })),
      text: t.Optional(t.String({ example: 'Соединённые Штаты Америки' })),
    }),
    {
      example: [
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
  ),
} as const

export type InflectionsModel = {
  [k in keyof typeof InflectionsModel]: UnwrapSchema<(typeof InflectionsModel)[k]>
}
