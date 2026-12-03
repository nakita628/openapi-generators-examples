import { t } from 'elysia'

export const BookSchema = t.Object({
  id: t.Optional(t.String({ example: 'afd6' })),
  name: t.Optional(t.String({ example: 'The Shadow Out of Time' })),
  year: t.Optional(t.String({ example: '1934' })),
})

export const SentenceSchema = t.Object({
  book: t.Optional(BookSchema),
  id: t.Optional(t.String({ example: 'd75b3350' })),
  sentence: t.Optional(
    t.String({
      example:
        'Around the first week in July I developed an unaccountable set of mixed emotions about that general northeasterly region.',
    }),
  ),
})
