import { Elysia, t } from 'elysia'
import { ChecksumIndexSchema, Sha1Schema } from '../../components/schemas'
import { ChecksumJsonModel } from './model'

export const checksumJson = new Elysia()
  .model({ ChecksumIndex: ChecksumIndexSchema, Sha1: Sha1Schema })
  .get('/checksum.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ChecksumIndex' },
    detail: {
      tags: ['checksums'],
      summary: 'Checksums of the translations',
      description: 'The SHA-1 checksum of every translation file, keyed by abbreviation.',
      operationId: 'listTranslationChecksums',
    },
  })
  .get('/:abbreviation/checksum.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChecksumJsonModel.listBookChecksumsParams,
    response: { 200: 'ChecksumIndex', 404: t.Void() },
    detail: {
      tags: ['checksums'],
      summary: 'Checksums of the books of a translation',
      description:
        'The SHA-1 checksum of every book file of the translation, keyed by book number.',
      operationId: 'listBookChecksums',
    },
  })
  .get('/:abbreviation/:book/checksum.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChecksumJsonModel.listChapterChecksumsParams,
    response: { 200: 'ChecksumIndex', 404: t.Void() },
    detail: {
      tags: ['checksums'],
      summary: 'Checksums of the chapters of a book',
      description: 'The SHA-1 checksum of every chapter file of the book, keyed by chapter number.',
      operationId: 'listChapterChecksums',
    },
  })
