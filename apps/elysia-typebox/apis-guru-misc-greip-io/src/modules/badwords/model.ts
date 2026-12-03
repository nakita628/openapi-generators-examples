import { t, type UnwrapSchema } from 'elysia'

export const BadwordsModel = {
  getBadWordsQuery: t.Object({
    key: t.String({
      externalDocs: {
        description: 'Greip API - Authentication',
        url: 'https://docs.greip.io/get-started/authentication',
      },
      example: '2517bc4fc3f790e8f09bc808bb63b899',
    }),
    text: t.String({ example: 'This is a sample text without profanity!' }),
    listBadWords: t.Optional(t.String({ example: 'no' })),
    scoreOnly: t.Optional(t.String({ example: 'no' })),
    format: t.Optional(
      t.String({
        externalDocs: {
          description: 'Greip API - Response Format',
          url: 'https://docs.greip.io/options/response-format',
        },
        example: 'JSON',
      }),
    ),
  }),
} as const

export type BadwordsModel = {
  [k in keyof typeof BadwordsModel]: UnwrapSchema<(typeof BadwordsModel)[k]>
}
