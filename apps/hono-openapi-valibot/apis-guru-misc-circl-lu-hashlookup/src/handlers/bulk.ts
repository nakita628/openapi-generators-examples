import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const bulkHandler = new Hono()
  .post(
    '/bulk/md5',
    describeRoute({
      description: "Bulk search of MD5 hashes in a JSON array with the key 'hashes'.",
      operationId: 'post_bulkmd5',
      responses: {
        '200': { description: 'Success' },
        '404': {
          description: "JSON format incorrect. An array of hashes in the key 'hashes' is expected.",
        },
      },
      tags: ['default'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/sha1',
    describeRoute({
      description: "Bulk search of SHA1 hashes in a JSON array with the 'hashes'.",
      operationId: 'post_bulksha1',
      responses: {
        '200': { description: 'Success' },
        '404': {
          description: "JSON format incorrect. An array of hashes in the key 'hashes' is expected.",
        },
      },
      tags: ['default'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
