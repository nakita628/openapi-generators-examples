import { Elysia, t } from 'elysia'
import { OpenapiShaModel } from './model'

export const openapiSha = new Elysia().get('/openapi.sha', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['checksums'],
    summary: 'Checksum of this document',
    description: 'The SHA-1 checksum of openapi.json.',
    operationId: 'getOpenApiChecksum',
  },
})
