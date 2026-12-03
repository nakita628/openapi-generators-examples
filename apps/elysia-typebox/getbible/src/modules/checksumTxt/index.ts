import { Elysia, t } from 'elysia'
import { ChecksumTxtModel } from './model'

export const checksumTxt = new Elysia()
  .get('/checksum.txt', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['checksums'],
      summary: 'Checksums of the translations as text',
      description:
        'The SHA-1 checksum of every translation file, one per line, with the columns: #, filename, sha.',
      operationId: 'listTranslationChecksumsText',
    },
  })
  .get('/:abbreviation/checksum.txt', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChecksumTxtModel.listBookChecksumsTextParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['checksums'],
      summary: 'Checksums of the books of a translation as text',
      description:
        'The SHA-1 checksum of every book file of the translation, one per line, with the columns: #, filename, sha.',
      operationId: 'listBookChecksumsText',
    },
  })
  .get('/:abbreviation/:book/checksum.txt', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChecksumTxtModel.listChapterChecksumsTextParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['checksums'],
      summary: 'Checksums of the chapters of a book as text',
      description:
        'The SHA-1 checksum of every chapter file of the book, one per line, with the columns: #, filename, sha.',
      operationId: 'listChapterChecksumsText',
    },
  })
