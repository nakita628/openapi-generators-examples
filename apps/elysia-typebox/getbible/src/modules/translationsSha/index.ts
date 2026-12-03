import { Elysia, t } from 'elysia'
import { TranslationsShaModel } from './model'

export const translationsSha = new Elysia().get('/translations.sha', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['checksums'],
    summary: 'Checksum of the index of the translations',
    description: 'The SHA-1 checksum of translations.json.',
    operationId: 'getTranslationIndexChecksum',
  },
})
