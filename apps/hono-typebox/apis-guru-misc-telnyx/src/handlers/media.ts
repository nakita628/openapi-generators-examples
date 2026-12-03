import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UpdateMediaRequestSchema, UploadMediaRequestSchema } from '../components'

export const mediaHandler = new Hono()
  .get('/media', (c) => { throw new Error('Not implemented') })
  .post(
    '/media',
    tbValidator('json', UploadMediaRequestSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          media: Type.String({
            description: 'The file you want to upload. The maximum allowed size is 20 MB.',
          }),
          media_name: Type.Optional(
            Type.String({ description: 'The unique identifier of a file.', examples: ['my_file'] }),
          ),
          ttl_secs: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        },
        { examples: [{ media: 'string($binary)', media_name: 'my-file', ttl_secs: 86400 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:media_name',
    tbValidator('param', Type.Object({ media_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/media/:media_name',
    tbValidator('param', Type.Object({ media_name: Type.String() })),
    tbValidator('json', UpdateMediaRequestSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          media: Type.Optional(
            Type.String({
              description: 'The file you want to upload. The maximum allowed size is 20 MB.',
            }),
          ),
          ttl_secs: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        },
        { examples: [{ media: 'string($binary)', ttl_secs: 86400 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:media_name',
    tbValidator('param', Type.Object({ media_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:media_name/download',
    tbValidator('param', Type.Object({ media_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
