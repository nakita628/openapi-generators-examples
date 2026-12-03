import { Elysia, t } from 'elysia'
import { BooksShaModel } from './model'

export const booksSha = new Elysia().get('/:abbreviation/books.sha', ({ params }) => { throw new Error('Not implemented') }, {
  params: BooksShaModel.getBookIndexChecksumParams,
  response: { 200: t.Void(), 404: t.Void() },
  detail: {
    tags: ['checksums'],
    summary: 'Checksum of the index of the books of a translation',
    description: 'The SHA-1 checksum of the books.json of the translation.',
    operationId: 'getBookIndexChecksum',
  },
})
