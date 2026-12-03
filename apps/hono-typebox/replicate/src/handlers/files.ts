import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const filesHandler = new Hono()
  .get('/files', (c) => { throw new Error('Not implemented') })
  .post(
    '/files',
    tbValidator(
      'form',
      Type.Object({
        content: Type.String({ description: 'The file content' }),
        filename: Type.Optional(Type.String({ maxLength: 255, description: 'The filename' })),
        metadata: Type.Optional(
          Type.Object(
            {},
            { description: 'User-provided metadata associated with the file', default: {} },
          ),
        ),
        type: Type.Optional(
          Type.String({
            description: 'The content / MIME type for the file',
            default: 'application/octet-stream',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/files/:file_id', tbValidator('param', Type.Object({ file_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/files/:file_id',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/download',
    tbValidator('param', Type.Object({ file_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        owner: Type.String(),
        expiry: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        signature: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
