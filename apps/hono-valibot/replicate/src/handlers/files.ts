import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesHandler = new Hono()
  .get('/files', (c) => { throw new Error('Not implemented') })
  .post(
    '/files',
    sValidator(
      'form',
      v.object({
        content: v.pipe(v.file(), v.description('The file content')),
        filename: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('The filename')),
        ),
        metadata: v.pipe(
          v.optional(v.object({}), {}),
          v.description('User-provided metadata associated with the file'),
        ),
        type: v.pipe(
          v.optional(v.string(), 'application/octet-stream'),
          v.description('The content / MIME type for the file'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/files/:file_id', sValidator('param', v.object({ file_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/files/:file_id', sValidator('param', v.object({ file_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/:file_id/download',
    sValidator('param', v.object({ file_id: v.string() })),
    sValidator(
      'query',
      v.object({
        owner: v.string(),
        expiry: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        signature: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
