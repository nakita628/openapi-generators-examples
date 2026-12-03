import { Elysia, t } from 'elysia'
import { ChecksumShaModel } from './model'

export const checksumSha = new Elysia()
  .get('/checksum.sha', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['checksums'],
      summary: 'Checksum of the checksums of the translations',
      description: 'The SHA-1 checksum of checksum.json.',
      operationId: 'getTranslationChecksumIndexChecksum',
    },
  })
  .get('/:abbreviation/checksum.sha', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChecksumShaModel.getBookChecksumIndexChecksumParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['checksums'],
      summary: 'Checksum of the checksums of the books of a translation',
      description: 'The SHA-1 checksum of the checksum.json of the translation.',
      operationId: 'getBookChecksumIndexChecksum',
    },
  })
  .get('/:abbreviation/:book/checksum.sha', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChecksumShaModel.getChapterChecksumIndexChecksumParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['checksums'],
      summary: 'Checksum of the checksums of the chapters of a book',
      description: 'The SHA-1 checksum of the checksum.json of the book.',
      operationId: 'getChapterChecksumIndexChecksum',
    },
  })
