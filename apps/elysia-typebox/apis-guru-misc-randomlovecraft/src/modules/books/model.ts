import { t, type UnwrapSchema } from 'elysia'
import { BookSchema, SentenceSchema } from '../../components/schemas'

export const BooksModel = {
  getBooksResponse200: t.Object({ data: t.Optional(t.Array(BookSchema)) }),
  getSentencesFromBookParams: t.Object({ id: t.String() }),
  getSentencesFromBookQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 100, default: 1 })),
  }),
  getSentencesFromBookResponse200: t.Object({ data: t.Optional(t.Array(SentenceSchema)) }),
} as const

export type BooksModel = { [k in keyof typeof BooksModel]: UnwrapSchema<(typeof BooksModel)[k]> }
