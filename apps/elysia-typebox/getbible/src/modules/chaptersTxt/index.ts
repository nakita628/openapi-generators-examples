import { Elysia, t } from 'elysia'
import { ChaptersTxtModel } from './model'

export const chaptersTxt = new Elysia().get(
  '/:abbreviation/:book/chapters.txt',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: ChaptersTxtModel.listChaptersTextParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['chapters'],
      summary: 'Index of the chapters of a book as text',
      description:
        'Every chapter of the book, one per line, with the columns: #, language, translation, abbreviation, textdirection, book_nr, book_name, filename, sha.',
      operationId: 'listChaptersText',
    },
  },
)
