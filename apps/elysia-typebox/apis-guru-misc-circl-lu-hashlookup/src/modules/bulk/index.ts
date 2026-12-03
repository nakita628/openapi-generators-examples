import { Elysia, t } from 'elysia'
import { BulkModel } from './model'

export const bulk = new Elysia()
  .post('/bulk/md5', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['default'],
      description: "Bulk search of MD5 hashes in a JSON array with the key 'hashes'.",
      operationId: 'post_bulkmd5',
    },
  })
  .post('/bulk/sha1', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['default'],
      description: "Bulk search of SHA1 hashes in a JSON array with the 'hashes'.",
      operationId: 'post_bulksha1',
    },
  })
