import { Elysia, t } from 'elysia'
import { ChaptersShaModel } from './model'

export const chaptersSha = new Elysia().get(
  '/:abbreviation/:book/chapters.sha',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: ChaptersShaModel.getChapterIndexChecksumParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['checksums'],
      summary: 'Checksum of the index of the chapters of a book',
      description: 'The SHA-1 checksum of the chapters.json of the book.',
      operationId: 'getChapterIndexChecksum',
    },
  },
)
