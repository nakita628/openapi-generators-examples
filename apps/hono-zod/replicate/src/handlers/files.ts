import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesHandler = new Hono()
  .get('/files', (c) => { throw new Error('Not implemented') })
  .post(
    '/files',
    sValidator(
      'form',
      z.object({
        content: z.file().meta({ description: 'The file content' }),
        filename: z.string().max(255).meta({ description: 'The filename' }).exactOptional(),
        metadata: z
          .object({})
          .default({})
          .meta({ description: 'User-provided metadata associated with the file' })
          .exactOptional(),
        type: z
          .string()
          .default('application/octet-stream')
          .meta({ description: 'The content / MIME type for the file' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/files/:file_id', sValidator('param', z.object({ file_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/files/:file_id', sValidator('param', z.object({ file_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/:file_id/download',
    sValidator('param', z.object({ file_id: z.string() })),
    sValidator(
      'query',
      z.object({
        owner: z.string(),
        expiry: z.coerce.bigint().pipe(z.int64()),
        signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
