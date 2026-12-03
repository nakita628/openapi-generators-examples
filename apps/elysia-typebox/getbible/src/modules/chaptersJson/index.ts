import { Elysia, t } from 'elysia'
import {
  ChapterIndexSchema,
  ChapterSummarySchema,
  DirectionSchema,
  Sha1Schema,
} from '../../components/schemas'
import { ChaptersJsonModel } from './model'

export const chaptersJson = new Elysia()
  .model({
    ChapterIndex: ChapterIndexSchema,
    ChapterSummary: ChapterSummarySchema,
    Direction: DirectionSchema,
    Sha1: Sha1Schema,
  })
  .get('/:abbreviation/:book/chapters.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChaptersJsonModel.listChaptersParams,
    response: { 200: 'ChapterIndex', 404: t.Void() },
    detail: {
      tags: ['chapters'],
      summary: 'Index of the chapters of a book',
      description:
        'Every chapter of the book with its details and checksum, keyed by chapter number.',
      operationId: 'listChapters',
    },
  })
